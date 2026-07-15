import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { FiArrowLeft, FiUser, FiDollarSign, FiPlayCircle, FiLock, FiBookOpen } from "react-icons/fi";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchCourseData();
  }, [id]);

  const fetchCourseData = async () => {
    try {
      setLoading(true);
      // Fetch course details
      const courseRes = await api.get(`/courses/${id}`);
      setCourse(courseRes.data.course);

      // Fetch lessons outline
      const lessonsRes = await api.get(`/lessons/${id}`);
      setLessons(lessonsRes.data.lessons || []);

      // Check if student is enrolled
      const enrolledRes = await api.get("/enrollments/my-courses");
      const myCourses = enrolledRes.data.courses || [];
      const enrolled = myCourses.some((c) => String(c.id) === String(id));
      setIsEnrolled(enrolled);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const enroll = async () => {
    try {
      setEnrolling(true);
      await api.post("/enrollments", { course_id: id });
      alert("Enrolled Successfully! Starting Classroom...");
      setIsEnrolled(true);
      navigate(`/student/course/${id}/classroom`);
    } catch (error) {
      alert(error.response?.data?.message || "Enrollment Failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout role="student">
        <div className="p-20 flex flex-col items-center justify-center text-slate-400">
          <svg className="animate-spin h-8 w-8 text-indigo-600 mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-xs font-semibold">Loading course outline...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (!course) {
    return (
      <DashboardLayout role="student">
        <div className="text-center py-20 text-slate-400">
          <h2 className="text-lg font-bold text-slate-700">Course Not Found</h2>
          <p className="text-xs mt-2">The course you are looking for might have been removed.</p>
          <Link to="/student/courses" className="text-indigo-600 font-bold text-sm hover:underline mt-4 inline-block">
            Browse other courses
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="student">
      {/* Title Header with Back link */}
      <div className="mb-8">
        <Link
          to="/student/courses"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-3 uppercase tracking-wider"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Browse</span>
        </Link>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Course Overview
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Details Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm shadow-slate-100/40">
            <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight leading-snug">
              {course.title}
            </h2>
            <div className="flex items-center gap-2 mt-3 text-sm text-slate-500 font-medium">
              <FiUser className="text-indigo-500 w-4.5 h-4.5" />
              <span>Instructor: <span className="font-bold text-slate-700">{course.instructor || "System"}</span></span>
            </div>
            <p className="text-slate-500 text-sm mt-6 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Curriculum Section */}
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm shadow-slate-100/40">
            <h3 className="text-lg font-bold text-slate-800 tracking-tight mb-4 flex items-center gap-2">
              <FiBookOpen className="text-indigo-600 w-5 h-5" /> Course Syllabus ({lessons.length} Modules)
            </h3>
            {lessons.length === 0 ? (
              <p className="text-xs text-slate-400 font-medium">No lessons published yet. Check back soon!</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {lessons.map((lesson, idx) => (
                  <div key={lesson.id} className="py-4 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <FiPlayCircle className="text-slate-300 w-5 h-5 shrink-0" />
                      <div>
                        <h4 className="text-sm font-bold text-slate-700">{lesson.title}</h4>
                        <span className="text-[10px] text-slate-400 font-semibold uppercase">Module {idx + 1}</span>
                      </div>
                    </div>
                    {!isEnrolled && (
                      <span className="text-slate-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                        <FiLock className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Locked</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Purchase Panel */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-md shadow-slate-100/40 flex flex-col">
            <div className="relative h-48 bg-slate-900 overflow-hidden shrink-0">
              <img
                src={`http://localhost:5000/uploads/${course.thumbnail}`}
                alt={course.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&auto=format&fit=crop";
                }}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                  Course Cost
                </h4>
                <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-1 flex items-center">
                  ₹ {course.price}
                </h2>
                <ul className="text-xs text-slate-400 font-medium space-y-2 mt-6">
                  <li className="flex items-center gap-2">✓ Full lifetime access</li>
                  <li className="flex items-center gap-2">✓ Downloadable study notes</li>
                  <li className="flex items-center gap-2">✓ Certificate of completion</li>
                </ul>
              </div>

              {isEnrolled ? (
                <button
                  onClick={() => navigate(`/student/course/${id}/classroom`)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-emerald-600/20 active:scale-[0.98] text-center"
                >
                  Resume Learning
                </button>
              ) : (
                <button
                  onClick={enroll}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
                  disabled={enrolling}
                >
                  {enrolling ? "Enrolling..." : "Enroll Now"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}