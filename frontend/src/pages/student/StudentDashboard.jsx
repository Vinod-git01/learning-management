import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardCard from "../../components/DashboardCard";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { FiBookOpen, FiActivity, FiArrowRight } from "react-icons/fi";

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [progressCount, setProgressCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const courseRes = await api.get("/enrollments/my-courses");
      setCourses(courseRes.data.courses || []);

      const progressRes = await api.get("/progress");
      const completedList = progressRes.data.progress || [];
      setProgressCount(completedList.filter((p) => p.completed).length);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="student">
      {/* Welcome Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Student Dashboard
          </h1>
          <p className="text-sm text-slate-400 font-medium mt-1">
            Browse your library, track completed modules, and resume lectures.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <DashboardCard title="Enrolled Courses" value={courses.length} />
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100/40 flex items-center justify-between hover:shadow-md hover:border-slate-200/60 transition-all duration-200">
          <div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
              Completed Lessons
            </h3>
            <h2 className="text-3xl font-extrabold text-slate-800 mt-2 tracking-tight">
              {progressCount}
            </h2>
          </div>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center border bg-emerald-50 text-emerald-600 border-emerald-100">
            <FiActivity className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100/40 flex items-center justify-between hover:shadow-md hover:border-slate-200/60 transition-all duration-200">
          <div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
              Academic Standing
            </h3>
            <h2 className="text-xl font-extrabold text-slate-800 mt-2 tracking-tight">
              Excellent
            </h2>
          </div>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center border bg-indigo-50 text-indigo-600 border-indigo-100">
            <FiBookOpen className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Enrolled Courses Highlights */}
      <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm shadow-slate-100/40">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">
            Recent Enrolled Courses
          </h2>
          <Link
            to="/student/my-learning"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1.5"
          >
            <span>View All My Learning</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="p-10 flex flex-col items-center justify-center text-slate-400">
            <svg className="animate-spin h-6 w-6 text-indigo-600 mb-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-xs font-semibold">Loading your dashboard...</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="p-10 text-center text-slate-400 border border-dashed border-slate-200 rounded-2xl">
            <FiBookOpen className="w-10 h-10 mx-auto mb-3 text-slate-300" />
            <p className="text-sm font-bold text-slate-700">No Courses Registered</p>
            <p className="text-xs text-slate-400 mt-1">
              You are not enrolled in any modules. Check out our course catalog!
            </p>
            <Link
              to="/student/courses"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-xl text-xs transition-all duration-200 mt-4"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {courses.slice(0, 2).map((course) => (
              <div
                key={course.id}
                className="border border-slate-100 hover:border-slate-200 rounded-2xl p-5 bg-slate-50/50 flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>
                <Link
                  to={`/student/course/${course.id}`}
                  className="mt-6 flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-200"
                >
                  <span>Resume Course</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}