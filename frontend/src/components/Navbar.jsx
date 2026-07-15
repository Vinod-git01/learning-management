import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FiBell, FiSearch, FiUser } from "react-icons/fi";

export default function Navbar() {
  const { user } = useContext(AuthContext);

  // Get user initials for the avatar badge
  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm shadow-slate-100/50">
      {/* Page Title & Greeting */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
          Lumiere Workspace
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Welcome back, <span className="font-medium text-slate-600">{user?.name || "User"}</span>!
        </p>
      </div>

      {/* Search & Actions */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative hidden md:block w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
            <FiSearch className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search lessons, materials..."
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl py-2 pl-10 pr-4 text-xs font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
          />
        </div>

        {/* Notifications Icon */}
        <button className="relative p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-50 transition-colors">
          <FiBell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full ring-2 ring-white"></span>
        </button>

        {/* User Badging */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-bold text-slate-800">{user?.name}</div>
            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
              {user?.role}
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm border border-indigo-100 shadow-sm">
            {getInitials(user?.name)}
          </div>
        </div>
      </div>
    </header>
  );
}