import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { FiSearch, FiBook, FiUser, FiInfo } from "react-icons/fi";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/courses");
      setCourses(res.data.courses);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.instructor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout role="admin">
      {/* Title Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Manage Courses
        </h1>
        <p className="text-sm text-slate-400 font-medium mt-1">
          Review, browse, and audit all courses published by instructors.
        </p>
      </div>

      {/* Filter and Search Section */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm shadow-slate-100/40 mb-6 flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
            <FiSearch className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Search courses by title or instructor..."
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Courses Catalog Card */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm shadow-slate-100/40 overflow-hidden">
        {loading ? (
          <div className="p-10 flex flex-col items-center justify-center text-slate-400">
            <svg className="animate-spin h-8 w-8 text-indigo-600 mb-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-xs font-semibold">Retrieving courses catalogue...</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="p-16 text-center text-slate-400">
            <FiBook className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            <p className="text-sm font-bold text-slate-600">No Courses Found</p>
            <p className="text-xs text-slate-400 mt-1">Try matching another keyword or instructor name.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <th className="p-4 pl-6">Course Thumbnail</th>
                  <th className="p-4">Title & ID</th>
                  <th className="p-4">Instructor</th>
                  <th className="p-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-700">
                {filteredCourses.map((course) => (
                  <tr key={course.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 pl-6">
                      <img
                        src={`http://localhost:5000/uploads/${course.thumbnail}`}
                        alt={course.title}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=300&auto=format&fit=crop";
                        }}
                        className="w-16 h-10 object-cover rounded-lg border border-slate-100 shadow-sm"
                      />
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{course.title}</div>
                      <div className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">ID: #{course.id}</div>
                    </td>
                    <td className="p-4 text-slate-500 font-normal">
                      <div className="flex items-center gap-1.5 font-medium text-slate-700">
                        <FiUser className="w-4 h-4 text-indigo-500" />
                        <span>{course.instructor || "System"}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-400 font-normal max-w-xs truncate">
                      <div className="flex items-center gap-1.5">
                        <FiInfo className="w-4 h-4 shrink-0 text-slate-300" />
                        <span className="truncate">{course.description}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}