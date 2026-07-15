import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { FiArrowLeft, FiBook, FiVideo, FiYoutube, FiUploadCloud } from "react-icons/fi";

export default function AddLesson() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    video_type: "upload",
    video_url: ""
  });

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title) {
      setErrorMsg("Lesson title is required.");
      return;
    }
    if (form.video_type === "youtube" && !form.video_url) {
      setErrorMsg("YouTube URL is required.");
      return;
    }
    if (form.video_type === "upload" && !video) {
      setErrorMsg("Please select a video file to upload.");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");

      const data = new FormData();
      data.append("course_id", courseId);
      data.append("title", form.title);
      data.append("video_type", form.video_type);
      data.append("video_url", form.video_url);

      if (video) {
        data.append("video_file", video);
      }

      await api.post("/lessons", data);
      alert("Lesson Created Successfully!");
      navigate(`/instructor/course/${courseId}/lessons`);
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Failed to create lesson.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="instructor">
      {/* Title Header with Back link */}
      <div className="mb-8">
        <Link
          to={`/instructor/course/${courseId}/lessons`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-3 uppercase tracking-wider"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Syllabus</span>
        </Link>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Add New Lesson
        </h1>
        <p className="text-sm text-slate-400 font-medium mt-1">
          Provide a lesson title, upload a video file, or insert a YouTube link.
        </p>
      </div>

      <div className="max-w-2xl bg-white border border-slate-100 p-8 md:p-10 rounded-3xl shadow-xl shadow-slate-100/30">
        {errorMsg && (
          <div className="mb-6 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl p-4 text-xs font-semibold text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Lesson Title */}
          <div className="space-y-1.5">
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
              Lesson Title
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <FiBook className="w-4.5 h-4.5" />
              </span>
              <input
                type="text"
                placeholder="e.g. Introduction to Variables"
                className="w-full border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                disabled={loading}
              />
            </div>
          </div>

          {/* Video Type selector */}
          <div className="space-y-1.5">
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
              Video Source
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border text-sm font-bold transition-all ${
                  form.video_type === "upload"
                    ? "border-indigo-600 bg-indigo-50/50 text-indigo-600 shadow-sm"
                    : "border-slate-200 hover:bg-slate-50 text-slate-500"
                }`}
                onClick={() => setForm({ ...form, video_type: "upload" })}
                disabled={loading}
              >
                <FiVideo className="w-5 h-5" />
                <span>Upload Local Video</span>
              </button>
              <button
                type="button"
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border text-sm font-bold transition-all ${
                  form.video_type === "youtube"
                    ? "border-indigo-600 bg-indigo-50/50 text-indigo-600 shadow-sm"
                    : "border-slate-200 hover:bg-slate-50 text-slate-500"
                }`}
                onClick={() => setForm({ ...form, video_type: "youtube" })}
                disabled={loading}
              >
                <FiYoutube className="w-5 h-5" />
                <span>YouTube Link</span>
              </button>
            </div>
          </div>

          {/* Conditional Input */}
          {form.video_type === "youtube" ? (
            <div className="space-y-1.5 animate-fadeIn">
              <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
                YouTube Video URL
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <FiYoutube className="w-4.5 h-4.5" />
                </span>
                <input
                  type="text"
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all"
                  value={form.video_url}
                  onChange={(e) => setForm({ ...form, video_url: e.target.value })}
                  disabled={loading}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 animate-fadeIn">
              <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
                Video File
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:bg-slate-50 transition-colors relative cursor-pointer group">
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setVideo(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  id="video-upload-file"
                  disabled={loading}
                />
                <div className="flex flex-col items-center">
                  <FiUploadCloud className="w-10 h-10 text-slate-300 group-hover:text-indigo-500 mb-2 transition-colors" />
                  <p className="text-sm font-bold text-slate-700">
                    {video ? video.name : "Select Video File"}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Drag and drop file here, or click to browse. Max size 50MB.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-slate-100 flex gap-3">
            <button
              type="submit"
              className="flex-1 sm:flex-initial bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-8 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/25 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving Video...
                </>
              ) : (
                "Save Lesson"
              )}
            </button>
            <Link
              to={`/instructor/course/${courseId}/lessons`}
              className="flex-1 sm:flex-initial text-center py-3.5 px-6 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-sm transition-all"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}