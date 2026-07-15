import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import { FiUser, FiMail, FiLock, FiBookOpen } from "react-icons/fi";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setErrorMsg("All fields are required.");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");
      await api.post("/auth/register", form);
      alert("Registration Successful! Please login.");
      navigate("/");
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Registration Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden px-4">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-indigo-200/40 blur-3xl -z-10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-violet-200/40 blur-3xl -z-10"></div>

      <div className="bg-white border border-slate-100/80 p-10 rounded-3xl shadow-xl shadow-slate-100/50 w-full max-w-md relative z-10 transition-all">
        {/* Brand/Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 mb-4">
            <FiBookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight text-center">
            Create an account
          </h1>
          <p className="text-slate-400 text-xs mt-1 text-center font-medium">
            Join Lumiere LMS to start teaching or learning
          </p>
        </div>

        {/* Error Message banner */}
        {errorMsg && (
          <div className="mb-5 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl p-3.5 text-xs font-semibold text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Input */}
          <div className="space-y-1.5">
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
              Full Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <FiUser className="w-4.5 h-4.5" />
              </span>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all"
                value={form.name}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="space-y-1.5">
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <FiMail className="w-4.5 h-4.5" />
              </span>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all"
                value={form.email}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <FiLock className="w-4.5 h-4.5" />
              </span>
              <input
                type="password"
                name="password"
                placeholder="Min. 6 characters"
                className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all"
                value={form.password}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          {/* Role Dropdown */}
          <div className="space-y-1.5">
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wider block">
              Register As
            </label>
            <select
              name="role"
              className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-medium text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 bg-slate-50/50 focus:bg-white transition-all cursor-pointer"
              value={form.role}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating account...
              </>
            ) : (
              "Sign Up"
            )}
          </button>

          {/* Login Redirect link */}
          <p className="text-slate-400 text-xs text-center font-semibold pt-4">
            Already have an account?{" "}
            <Link to="/" className="text-indigo-600 hover:text-indigo-700 transition-colors ml-1 font-bold">
              Log in here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}