import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardLayout({ role, children }) {
  return (
    <div className="flex bg-slate-50 min-h-screen">
      {/* Navigation Sidebar */}
      <Sidebar role={role} />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Header Navigation */}
        <Navbar />

        {/* Dynamic Content Panel */}
        <main className="flex-1 p-8 md:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}