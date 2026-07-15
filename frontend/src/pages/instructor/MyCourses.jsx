import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";
import { FiPlusCircle, FiBookOpen, FiPlay, FiTrash2, FiFileText } from "react-icons/fi";

export default function MyCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/courses/my-courses");
      setCourses(res.data.courses || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course? All associated lessons will be removed.")) return;
    try {
      await api.delete(`/courses/${id}`);
      alert("Course Deleted Successfully");
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || "Delete Failed");
    }
  };

  return (
    <DashboardLayout role="instructor">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            My Courses
          </h1>
          <p className="text-sm text-slate-400 font-medium mt-1">
            Publish curriculum modules, upload lessons, and verify course status.
          </p>
        </div>
        <Link
          to="/instructor/create-course"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/15 active:scale-[0.98]"
        >
          <FiPlusCircle className="w-5 h-5" />
          <span>Create Course</span>
        </Link>
      </div>

      {/* Course Grid layout */}
      {loading ? (
        <div className="p-20 flex flex-col items-center justify-center text-slate-400">
          <svg className="animate-spin h-8 w-8 text-indigo-600 mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xs font-semibold">Loading courses database...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-white border border-slate-100 p-16 rounded-2xl shadow-sm text-center text-slate-400 max-w-xl mx-auto mt-10">
          <FiBookOpen className="w-16 h-16 mx-auto mb-4 text-indigo-300 bg-indigo-50 p-4 rounded-full border border-indigo-100" />
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">No Courses Published Yet</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Ready to share your knowledge? Create your first course, design custom lecture modules, and begin enrolling students.
          </p>
          <Link
            to="/instructor/create-course"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-all duration-200 mt-6 shadow-md"
          >
            + Add First Course
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-slate-100 rounded-2xl shadow-sm shadow-slate-100/40 overflow-hidden flex flex-col hover:shadow-lg hover:border-slate-200/50 transition-all duration-200 group"
            >
              {/* Thumbnail Area */}
              <div className="relative h-48 overflow-hidden bg-slate-900 shrink-0">
                <img
                  src={`http://localhost:5000/uploads/${course.thumbnail}`}
                  alt={course.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&auto=format&fit=crop";
                  }}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  ₹ {course.price}
                </span>
              </div>

              {/* Course Info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-800 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 line-clamp-3 leading-relaxed font-medium">
                    {course.description}
                  </p>
                </div>

                {/* Operations Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex gap-1.5 flex-1">
                    <button
                      onClick={() => navigate(`/instructor/course/${course.id}/add-lesson`)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 rounded-xl text-xs font-bold transition-all border border-slate-100"
                    >
                      <FiPlusCircle className="w-3.5 h-3.5" />
                      <span>Add Lesson</span>
                    </button>
                    <button
                      onClick={() => navigate(`/instructor/course/${course.id}/lessons`)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/10"
                    >
                      <FiPlay className="w-3.5 h-3.5" />
                      <span>Lectures</span>
                    </button>
                  </div>
                  <button
                    onClick={() => deleteCourse(course.id)}
                    className="p-2 bg-slate-50 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-400 rounded-xl border border-slate-100 transition-all"
                    title="Delete Course"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}