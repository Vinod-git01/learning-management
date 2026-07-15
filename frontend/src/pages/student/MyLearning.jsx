import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";
import { FiBookOpen, FiArrowRight, FiTv } from "react-icons/fi";

export default function MyLearning() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/enrollments/my-courses");
      setCourses(res.data.courses || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="student">
      {/* Title Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          My Learning
        </h1>
        <p className="text-sm text-slate-400 font-medium mt-1">
          Continue where you left off and inspect your syllabus progress.
        </p>
      </div>

      {loading ? (
        <div className="p-20 flex flex-col items-center justify-center text-slate-400">
          <svg className="animate-spin h-8 w-8 text-indigo-600 mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xs font-semibold">Loading your learning dashboard...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-white border border-slate-100 p-16 rounded-2xl shadow-sm text-center text-slate-400 max-w-xl mx-auto mt-10">
          <FiBookOpen className="w-16 h-16 mx-auto mb-4 text-indigo-300 bg-indigo-50 p-4 rounded-full border border-indigo-100" />
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">No Enrolled Courses</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            You haven't enrolled in any courses yet. Browse the course directory, enroll in modules, and begin building skills today.
          </p>
          <Link
            to="/student/courses"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-5 rounded-xl text-xs transition-all duration-200 mt-6 shadow-md"
          >
            Explore Course Catalogue
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-slate-100 rounded-2xl shadow-sm shadow-slate-100/40 overflow-hidden flex flex-col hover:shadow-lg hover:border-slate-200/50 transition-all duration-200 group"
            >
              {/* Cover image Area */}
              <div className="relative h-44 overflow-hidden bg-slate-900 shrink-0">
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
              </div>

              {/* Course Info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 line-clamp-3 leading-relaxed font-medium">
                    {course.description}
                  </p>
                </div>

                <button
                  onClick={() => navigate(`/student/course/${course.id}/classroom`)}
                  className="mt-6 w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/10 active:scale-[0.98]"
                >
                  <FiTv className="w-4 h-4" />
                  <span>Enter Classroom</span>
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
