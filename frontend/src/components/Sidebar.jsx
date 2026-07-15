import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { 
  FiGrid, 
  FiUsers, 
  FiBookOpen, 
  FiPlusCircle, 
  FiPlayCircle, 
  FiLogOut, 
  FiUser
} from "react-icons/fi";

export default function Sidebar({ role }) {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  const menu = {
    admin: [
      {
        name: "Dashboard",
        path: "/admin",
        icon: <FiGrid className="w-5 h-5" />
      },
      {
        name: "Students",
        path: "/admin/students",
        icon: <FiUsers className="w-5 h-5" />
      },
      {
        name: "Instructors",
        path: "/admin/instructors",
        icon: <FiUsers className="w-5 h-5" />
      },
      {
        name: "Courses",
        path: "/admin/courses",
        icon: <FiBookOpen className="w-5 h-5" />
      }
    ],
    instructor: [
      {
        name: "Dashboard",
        path: "/instructor",
        icon: <FiGrid className="w-5 h-5" />
      },
      {
        name: "My Courses",
        path: "/instructor/courses",
        icon: <FiBookOpen className="w-5 h-5" />
      },
      {
        name: "Create Course",
        path: "/instructor/create-course",
        icon: <FiPlusCircle className="w-5 h-5" />
      }
    ],
    student: [
      {
        name: "Dashboard",
        path: "/student",
        icon: <FiGrid className="w-5 h-5" />
      },
      {
        name: "Browse Courses",
        path: "/student/courses",
        icon: <FiBookOpen className="w-5 h-5" />
      },
      {
        name: "My Learning",
        path: "/student/my-learning",
        icon: <FiPlayCircle className="w-5 h-5" />
      }
    ]
  };

  const currentMenu = menu[role] || [];

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col min-h-screen border-r border-slate-800 shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/30">
          L
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">Lumiere LMS</h1>
          <span className="text-xs text-indigo-400 font-medium uppercase tracking-wider">{role} Panel</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1.5">
        {currentMenu.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/15"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
              }`}
            >
              <span className={`transition-transform duration-200 group-hover:scale-105 ${isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-400"}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* User Profile Card Footer */}
      {user && (
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400 border border-slate-700">
              <FiUser className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-semibold text-white truncate leading-snug">{user.name}</h4>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-red-950/30 hover:text-red-400 hover:border-red-900/50 text-slate-400 rounded-xl text-xs font-semibold border border-slate-700/80 transition-all duration-200"
          >
            <FiLogOut className="w-3.5 h-3.5" />
            Log Out
          </button>
        </div>
      )}
    </aside>
  );
}