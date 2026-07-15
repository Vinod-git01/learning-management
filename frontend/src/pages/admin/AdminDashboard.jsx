import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardCard from "../../components/DashboardCard";
import api from "../../services/api";
import { FiTrendingUp, FiActivity, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ students: 0, instructors: 0, courses: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(false);
      const res = await api.get("/admin/dashboard");
      setStats(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="admin">
      {/* Dashboard Title & Overview Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-400 font-medium mt-1">
            System performance and user registrations summary.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-xl px-3.5 py-2">
          <FiTrendingUp className="w-4 h-4" />
          <span>Real-time System Monitoring</span>
        </div>
      </div>

      {/* Grid statistics cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <DashboardCard title="Students" value={stats.students} />
        <DashboardCard title="Instructors" value={stats.instructors} />
        <DashboardCard title="Courses" value={stats.courses} />
      </div>

      {/* System Information Panel */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100/40">
          <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2 mb-4">
            <FiActivity className="text-indigo-600 w-5 h-5" /> Recent Operations
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-all">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Database Connection Active</p>
                <p className="text-xs text-slate-400 mt-0.5">LMS server connected successfully to local MySQL instances.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-all">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="text-sm font-semibold text-slate-700">User Registrations Live</p>
                <p className="text-xs text-slate-400 mt-0.5">Students and instructors can successfully create accounts and browse courses.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-all">
              <div className="w-2.5 h-2.5 rounded-full bg-violet-500 mt-1.5 shrink-0"></div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Video Storage Connected</p>
                <p className="text-xs text-slate-400 mt-0.5">Local video uploads and YouTube iframe links fully operational.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100/40 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 tracking-tight mb-2">
              System Logs
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Monitor course catalogs, register verification protocols, or audit system participants from the admin portal.
            </p>
          </div>
          <div className="space-y-2 mt-6">
            <Link
              to="/admin/students"
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-indigo-50/50 hover:text-indigo-600 rounded-xl text-xs font-bold text-slate-600 transition-all group"
            >
              <span>Verify Students list</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/admin/instructors"
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-indigo-50/50 hover:text-indigo-600 rounded-xl text-xs font-bold text-slate-600 transition-all group"
            >
              <span>Verify Instructors list</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}