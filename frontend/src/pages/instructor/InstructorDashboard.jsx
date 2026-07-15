import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardCard from "../../components/DashboardCard";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { FiBookOpen, FiPlusCircle, FiTrendingUp } from "react-icons/fi";

export default function InstructorDashboard() {
  const [coursesCount, setCoursesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/courses/my-courses");
      setCoursesCount(res.data.courses?.length || 0);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="instructor">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Instructor Panel
          </h1>
          <p className="text-sm text-slate-400 font-medium mt-1">
            Build curriculum, upload lectures, and track your publications.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl px-3.5 py-2">
          <FiTrendingUp className="w-4 h-4" />
          <span>Lecturer Status: Active</span>
        </div>
      </div>

      {/* Grid statistics cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <DashboardCard title="Courses" value={coursesCount} />
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100/40 flex items-center justify-between hover:shadow-md hover:border-slate-200/60 transition-all duration-200">
          <div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
              Enrolled Students
            </h3>
            <h2 className="text-3xl font-extrabold text-slate-800 mt-2 tracking-tight">
              --
            </h2>
          </div>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center border bg-emerald-50 text-emerald-600 border-emerald-100">
            <FiBookOpen className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100/40 flex items-center justify-between hover:shadow-md hover:border-slate-200/60 transition-all duration-200">
          <div>
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
              Instructor Level
            </h3>
            <h2 className="text-xl font-extrabold text-slate-800 mt-2 tracking-tight">
              Professional
            </h2>
          </div>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center border bg-indigo-50 text-indigo-600 border-indigo-100">
            <FiPlusCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Action shortcuts */}
      <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm shadow-slate-100/40">
        <h2 className="text-lg font-bold text-slate-800 tracking-tight mb-4">
          Quick Curriculum Actions
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Link
            to="/instructor/create-course"
            className="flex items-center gap-4 p-5 bg-indigo-50/40 border border-indigo-100/50 hover:bg-indigo-50 hover:border-indigo-200 rounded-2xl transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
              <FiPlusCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Publish a New Course</p>
              <p className="text-xs text-slate-400 mt-0.5">Publish outline, price tags, and thumbnail graphics.</p>
            </div>
          </Link>

          <Link
            to="/instructor/courses"
            className="flex items-center gap-4 p-5 bg-violet-50/40 border border-violet-100/50 hover:bg-violet-50 hover:border-violet-200 rounded-2xl transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center font-bold">
              <FiBookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Manage Published Courses</p>
              <p className="text-xs text-slate-400 mt-0.5">Inspect course listings, delete, or append lessons.</p>
            </div>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}