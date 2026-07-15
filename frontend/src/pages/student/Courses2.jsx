import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { FiSearch, FiBookOpen, FiUser, FiArrowRight } from "react-icons/fi";

export default function Courses2() {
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
      setCourses(res.data.courses || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout role="student">
      {/* Title Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Browse Courses
        </h1>
        <p className="text-sm text-slate-400 font-medium mt-1">
          Explore course curriculums, master new techniques, and learn at your own pace.
        </p>
      </div>

      {/* Filter and Search Section */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm shadow-slate-100/40 mb-8 flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
            <FiSearch className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Search catalog by title, skill keywords, or description..."
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Courses Catalog Card List */}
      {loading ? (
        <div className="p-20 flex flex-col items-center justify-center text-slate-400">
          <svg className="animate-spin h-8 w-8 text-indigo-600 mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xs font-semibold">Retrieving course directory...</p>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="bg-white border border-slate-100 p-16 rounded-2xl shadow-sm text-center text-slate-400 max-w-md mx-auto mt-10">
          <FiBookOpen className="w-16 h-16 mx-auto mb-4 text-slate-300" />
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">No Courses Found</h2>
          <p className="text-xs text-slate-400 mt-2">
            Try adjusting search terms or checking back later for newly published modules.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-slate-100 rounded-2xl shadow-sm shadow-slate-100/40 overflow-hidden flex flex-col hover:shadow-lg hover:border-slate-200/50 transition-all duration-200 group"
            >
              {/* Cover image Area */}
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
                  {/* Instructor Badge */}
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-indigo-500 mb-2">
                    <FiUser className="w-3 h-3" />
                    <span>{course.instructor || "Instructor"}</span>
                  </span>
                  <h3 className="text-base font-extrabold text-slate-800 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 line-clamp-3 leading-relaxed font-medium">
                    {course.description}
                  </p>
                </div>

                <Link
                  to={`/student/course/${course.id}`}
                  className="mt-6 w-full flex items-center justify-center gap-2 py-3 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-xl text-xs font-bold transition-all group-hover:shadow-md group-hover:shadow-indigo-600/10 active:scale-[0.98]"
                >
                  <span>View Details</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}