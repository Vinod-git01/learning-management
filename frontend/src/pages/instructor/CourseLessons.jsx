import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { FiArrowLeft, FiPlusCircle, FiTrash2, FiPlay, FiFileText, FiUpload, FiCheckCircle } from "react-icons/fi";

export default function CourseLessons() {
  const { courseId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [materials, setMaterials] = useState({}); // mapped as { lessonId: materialObject }
  const [loading, setLoading] = useState(true);
  const [uploadingMaterial, setUploadingMaterial] = useState({}); // mapped as { lessonId: boolean }

  useEffect(() => {
    fetchLessonsAndMaterials();
  }, []);

  const fetchLessonsAndMaterials = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/lessons/${courseId}`);
      const fetchedLessons = res.data.lessons || [];
      setLessons(fetchedLessons);

      // For each lesson, fetch study material
      const materialsData = {};
      await Promise.all(
        fetchedLessons.map(async (lesson) => {
          try {
            const matRes = await api.get(`/materials/${lesson.id}`);
            if (matRes.data.material && matRes.data.material.length > 0) {
              materialsData[lesson.id] = matRes.data.material[0];
            }
          } catch (err) {
            console.log(`Failed to fetch material for lesson ${lesson.id}`);
          }
        })
      );
      setMaterials(materialsData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteLesson = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lesson? This action cannot be undone.")) return;

    try {
      await api.delete(`/lessons/${id}`);
      alert("Lesson Deleted");
      fetchLessonsAndMaterials();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  const handleMaterialUpload = async (e, lessonId) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploadingMaterial((prev) => ({ ...prev, [lessonId]: true }));
      const formData = new FormData();
      formData.append("lesson_id", lessonId);
      formData.append("pdf", file);

      await api.post("/materials", formData);
      alert("Study Material PDF Uploaded Successfully!");
      
      // Refresh
      fetchLessonsAndMaterials();
    } catch (err) {
      alert(err.response?.data?.message || "Upload Failed");
    } finally {
      setUploadingMaterial((prev) => ({ ...prev, [lessonId]: false }));
    }
  };

  return (
    <DashboardLayout role="instructor">
      {/* Title Header with Back link */}
      <div className="mb-8">
        <Link
          to="/instructor/courses"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-3 uppercase tracking-wider"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </Link>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
              Manage Lessons
            </h1>
            <p className="text-sm text-slate-400 font-medium mt-1">
              Add lectures, embed video links, and upload PDF notes for students.
            </p>
          </div>
          <Link
            to={`/instructor/course/${courseId}/add-lesson`}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/15 active:scale-[0.98]"
          >
            <FiPlusCircle className="w-5 h-5" />
            <span>Add Lesson</span>
          </Link>
        </div>
      </div>

      {/* Lessons List container */}
      <div className="max-w-4xl">
        {loading ? (
          <div className="bg-white border border-slate-100 p-10 rounded-2xl shadow-sm text-center text-slate-400">
            <svg className="animate-spin h-8 w-8 text-indigo-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-xs font-semibold">Loading course syllabus...</p>
          </div>
        ) : lessons.length === 0 ? (
          <div className="bg-white border border-slate-100 p-16 rounded-2xl shadow-sm text-center text-slate-400">
            <FiPlay className="w-16 h-16 mx-auto mb-4 text-indigo-300 bg-indigo-50 p-4 rounded-full border border-indigo-100" />
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">No Lessons Uploaded</h2>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Curriculum is empty. Click "+ Add Lesson" to start uploading video content or attaching study materials.
            </p>
            <Link
              to={`/instructor/course/${courseId}/add-lesson`}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-all duration-200 mt-6 shadow-md"
            >
              + Create First Lesson
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {lessons.map((lesson, index) => {
              const activeMat = materials[lesson.id];
              return (
                <div
                  key={lesson.id}
                  className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    {/* Index & Title */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center font-bold text-slate-500 text-sm shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-slate-800 tracking-tight leading-snug">
                          {lesson.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-wider flex items-center gap-1.5">
                          <FiPlay className="w-3.5 h-3.5 text-indigo-500" />
                          <span>Video Source: {lesson.video_type}</span>
                        </p>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => deleteLesson(lesson.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-500 rounded-xl text-xs font-bold transition-all border border-slate-100 shrink-0"
                    >
                      <FiTrash2 className="w-4 h-4" />
                      <span>Remove</span>
                    </button>
                  </div>

                  {/* Material attachment section */}
                  <div className="mt-5 pt-4 border-t border-slate-100/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50/50 p-4 rounded-xl">
                    <div className="flex items-center gap-2.5">
                      <FiFileText className="w-5 h-5 text-slate-400 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-700">Study Materials</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {activeMat ? `PDF attached: ${activeMat.file_name}` : "No notes uploaded for this lecture module."}
                        </p>
                      </div>
                    </div>

                    {/* File Attachment interface */}
                    <div className="shrink-0">
                      {activeMat ? (
                        <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                          <FiCheckCircle className="w-4.5 h-4.5" />
                          <span>Uploaded</span>
                        </div>
                      ) : (
                        <div className="relative">
                          <input
                            type="file"
                            accept="application/pdf"
                            id={`material-${lesson.id}`}
                            className="hidden"
                            onChange={(e) => handleMaterialUpload(e, lesson.id)}
                            disabled={uploadingMaterial[lesson.id]}
                          />
                          <label
                            htmlFor={`material-${lesson.id}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-slate-100/80 text-slate-700 rounded-lg text-xs font-bold border border-slate-200 cursor-pointer transition-colors shadow-sm"
                          >
                            <FiUpload className="w-3.5 h-3.5" />
                            <span>{uploadingMaterial[lesson.id] ? "Uploading..." : "Upload PDF"}</span>
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}