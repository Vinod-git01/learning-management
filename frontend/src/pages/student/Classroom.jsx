import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { 
  FiArrowLeft, 
  FiPlayCircle, 
  FiCheckCircle, 
  FiFileText, 
  FiDownload, 
  FiAlertCircle,
  FiBookOpen
} from "react-icons/fi";

export default function Classroom() {
  const { courseId } = useParams();
  
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [progress, setProgress] = useState([]); // Array of { lesson_id: number }
  const [material, setMaterial] = useState(null); // Study material for the active lesson
  
  const [loading, setLoading] = useState(true);
  const [markingProgress, setMarkingProgress] = useState(false);

  useEffect(() => {
    fetchClassroomData();
  }, [courseId]);

  useEffect(() => {
    if (activeLesson) {
      fetchActiveLessonMaterial(activeLesson.id);
    }
  }, [activeLesson]);

  const fetchClassroomData = async () => {
    try {
      setLoading(true);
      
      // 1. Fetch course details
      const courseRes = await api.get(`/courses/${courseId}`);
      setCourse(courseRes.data.course);

      // 2. Fetch lessons list
      const lessonsRes = await api.get(`/lessons/${courseId}`);
      const fetchedLessons = lessonsRes.data.lessons || [];
      setLessons(fetchedLessons);
      if (fetchedLessons.length > 0) {
        setActiveLesson(fetchedLessons[0]);
      }

      // 3. Fetch completed progress list
      await fetchProgress();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    try {
      const progressRes = await api.get("/progress");
      setProgress(progressRes.data.progress || []);
    } catch (error) {
      console.log("Failed to fetch progress", error);
    }
  };

  const fetchActiveLessonMaterial = async (lessonId) => {
    try {
      setMaterial(null);
      const res = await api.get(`/materials/${lessonId}`);
      if (res.data.material && res.data.material.length > 0) {
        setMaterial(res.data.material[0]);
      }
    } catch (err) {
      console.log("Failed to load study material", err);
    }
  };

  const markLessonCompleted = async () => {
    if (!activeLesson) return;
    try {
      setMarkingProgress(true);
      await api.post("/progress/complete", { lesson_id: activeLesson.id });
      
      // Update progress locally & fetch
      await fetchProgress();
      alert("Lesson marked as completed!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to mark progress");
    } finally {
      setMarkingProgress(false);
    }
  };

  // Helper to extract YouTube ID
  const getYoutubeEmbedUrl = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    const id = (match && match[2].length === 11) ? match[2] : null;
    return id ? `https://www.youtube.com/embed/${id}` : null;
  };

  const isCompleted = (lessonId) => {
    return progress.some((p) => p.lesson_id === lessonId && p.completed);
  };

  // Calculate completion percentage
  const totalLessons = lessons.length;
  const completedLessons = lessons.filter((l) => isCompleted(l.id)).length;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  if (loading) {
    return (
      <DashboardLayout role="student">
        <div className="p-20 flex flex-col items-center justify-center text-slate-400">
          <svg className="animate-spin h-8 w-8 text-indigo-600 mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xs font-semibold">Opening workspace classroom...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!course || lessons.length === 0) {
    return (
      <DashboardLayout role="student">
        <div className="text-center py-20 text-slate-400">
          <FiAlertCircle className="w-12 h-12 mx-auto mb-3 text-slate-300" />
          <h2 className="text-lg font-bold text-slate-700">Classroom Unavailable</h2>
          <p className="text-xs mt-2">This course does not have any modules or lessons uploaded yet.</p>
          <Link to="/student/my-learning" className="text-indigo-600 font-bold text-sm hover:underline mt-4 inline-block">
            Back to library
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student">
      {/* Title Header with Back link */}
      <div className="mb-6">
        <Link
          to="/student/my-learning"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-3 uppercase tracking-wider"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Library</span>
        </Link>
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
          {course.title}
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main lecture player view */}
        <div className="lg:col-span-2 space-y-6">
          {activeLesson && (
            <div className="space-y-4">
              {/* Video Player Box */}
              <div className="bg-slate-900 aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-950 flex items-center justify-center relative">
                {activeLesson.video_type === "youtube" ? (
                  getYoutubeEmbedUrl(activeLesson.video_url) ? (
                    <iframe
                      src={getYoutubeEmbedUrl(activeLesson.video_url)}
                      title={activeLesson.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="text-slate-400 text-xs text-center p-6">
                      <FiAlertCircle className="w-10 h-10 mx-auto mb-2 text-rose-500" />
                      <p>Invalid YouTube URL provided for this lesson.</p>
                    </div>
                  )
                ) : activeLesson.video_file ? (
                  <video
                    src={`http://localhost:5000/uploads/videos/${activeLesson.video_file}`}
                    controls
                    className="w-full h-full object-contain"
                  ></video>
                ) : (
                  <div className="text-slate-400 text-xs text-center p-6">
                    <FiPlayCircle className="w-12 h-12 mx-auto mb-2 text-indigo-500" />
                    <p>No video file was uploaded for this lesson module.</p>
                  </div>
                )}
              </div>

              {/* Lesson Title and mark completed */}
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">Active Module</span>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight leading-snug mt-0.5">
                    {activeLesson.title}
                  </h2>
                </div>

                {isCompleted(activeLesson.id) ? (
                  <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold bg-emerald-50 border border-emerald-100 px-4 py-2.5 rounded-xl shrink-0">
                    <FiCheckCircle className="w-4.5 h-4.5" />
                    <span>Module Completed</span>
                  </div>
                ) : (
                  <button
                    onClick={markLessonCompleted}
                    className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-all duration-200 shadow-md shadow-indigo-600/10 active:scale-[0.98] shrink-0"
                    disabled={markingProgress}
                  >
                    {markingProgress ? "Saving Progress..." : "Mark as Completed"}
                  </button>
                )}
              </div>

              {/* Study materials card */}
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/40">
                <h3 className="text-sm font-bold text-slate-800 tracking-tight mb-4 flex items-center gap-2">
                  <FiFileText className="text-indigo-600 w-4.5 h-4.5" /> Study Notes & Downloads
                </h3>
                {material ? (
                  <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 border border-rose-100 flex items-center justify-center font-bold text-sm shrink-0">
                        PDF
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-slate-700 truncate leading-snug">{material.file_name}</p>
                        <p className="text-[9px] text-slate-400 font-semibold uppercase mt-0.5">Attached Lecture Resource</p>
                      </div>
                    </div>
                    <a
                      href={`http://localhost:5000/uploads/${material.file_path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-2.5 bg-white hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-200 transition-colors shrink-0"
                      title="Download PDF"
                    >
                      <FiDownload className="w-4 h-4" />
                    </a>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 font-medium">No downloadable resource attached to this lesson.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar curriculum navigation list */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm shadow-slate-100/40 space-y-6">
            {/* Overall course progress */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-2">
                <span>Course Completion</span>
                <span className="text-indigo-600">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold mt-2">
                {completedLessons} of {totalLessons} modules finished
              </p>
            </div>

            {/* List of Lessons */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Syllabus Timeline
              </h4>
              <div className="space-y-1.5">
                {lessons.map((lesson, idx) => {
                  const isActive = activeLesson && activeLesson.id === lesson.id;
                  const completed = isCompleted(lesson.id);

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setActiveLesson(lesson)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-left transition-all ${
                        isActive
                          ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                          : "bg-slate-50/50 hover:bg-slate-100/60 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {completed ? (
                          <FiCheckCircle className="text-emerald-500 w-5 h-5 shrink-0" />
                        ) : (
                          <FiPlayCircle className={`${isActive ? "text-indigo-400" : "text-slate-400"} w-5 h-5 shrink-0`} />
                        )}
                        <div>
                          <p className={`text-xs font-bold ${isActive ? "text-white" : "text-slate-800"} line-clamp-1`}>
                            {lesson.title}
                          </p>
                          <span className={`text-[9px] font-semibold uppercase mt-0.5 ${isActive ? "text-slate-400" : "text-slate-400"}`}>
                            Module {idx + 1}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
