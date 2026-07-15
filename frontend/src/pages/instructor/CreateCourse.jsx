import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { FiBook, FiInfo, FiDollarSign, FiCamera, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function CreateCourse() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", price: "" });
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnail(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.price || !thumbnail) {
      setErrorMsg("All fields including a thumbnail cover image are required.");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");

      const data = new FormData();
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("price", form.price);
      data.append("thumbnail", thumbnail);

      await api.post("/courses", data);
      alert("Course Published Successfully!");
      navigate("/instructor/courses");
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Failed to publish course. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="instructor">
      {/* Title Header with Back link */}
      <div className="mb-8">
        <Link
          to="/instructor/courses"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-3 uppercase tracking-wider"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </Link>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Publish a New Course
        </h1>
        <p className="text-sm text-slate-400 font-medium mt-1">
          Set up title, pricing parameters, and upload high-resolution card covers.
        </p>
      </div>

      <div className="max-w-3xl bg-white border border-slate-100 p-8 md:p-10 rounded-3xl shadow-xl shadow-slate-100/30">
        {errorMsg && (
          <div className="mb-6 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl p-4 text-xs font-semibold text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Course Info */}
          <div className="space-y-4">
            <h3 className="text-slate-800 font-bold text-sm border-b border-slate-100 pb-2">
              Course Details
            </h3>

            {/* Course Title */}
            <div className="space-y-1.5">
              <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
                Course Title
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <FiBook className="w-4.5 h-4.5" />
                </span>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Master JavaScript from Scratch"
                  className="w-full border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all"
                  value={form.title}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Course Description */}
            <div className="space-y-1.5">
              <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
                Description
              </label>
              <div className="relative">
                <span className="absolute top-3.5 left-0 flex items-start pl-3.5 pointer-events-none text-slate-400">
                  <FiInfo className="w-4.5 h-4.5" />
                </span>
                <textarea
                  name="description"
                  placeholder="Provide a comprehensive outline, objectives, and targeted audience overview..."
                  rows="5"
                  className="w-full border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all resize-none"
                  value={form.description}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Course Price */}
            <div className="space-y-1.5">
              <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
                Course Price (INR)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400 font-bold">
                  <FiDollarSign className="w-4.5 h-4.5" />
                </span>
                <input
                  type="number"
                  name="price"
                  placeholder="e.g. 1499"
                  className="w-full border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all"
                  value={form.price}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Cover Area */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-slate-800 font-bold text-sm pb-1">
              Course Banner Cover
            </h3>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Thumbnail Display preview */}
              <div className="w-48 h-32 rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0 relative group shadow-sm">
                {thumbnailPreview ? (
                  <img src={thumbnailPreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <FiCamera className="w-8 h-8 text-slate-300" />
                )}
              </div>

              {/* Upload settings */}
              <div className="space-y-2 w-full">
                <p className="text-xs text-slate-400 font-medium">
                  We support JPG, PNG, or WEBP formats. Recommended resolution ratio is 16:9.
                </p>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="thumbnail-upload"
                    disabled={loading}
                  />
                  <label
                    htmlFor="thumbnail-upload"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200/80 text-slate-700 rounded-xl text-xs font-bold border border-slate-200 cursor-pointer transition-colors"
                  >
                    <FiCamera className="w-4 h-4" />
                    <span>Choose Cover Image</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Publish Action Button */}
          <div className="pt-6 border-t border-slate-100">
            <button
              type="submit"
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-8 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/25 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              disabled={loading}
            >
              {loading ? "Publishing Catalogue..." : "Publish Course Module"}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}