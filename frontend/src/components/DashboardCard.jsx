import { FiBookOpen, FiUsers, FiVideo } from "react-icons/fi";

export default function DashboardCard({ title, value }) {
  // Determine icon and color schemes based on the card title
  const getCardDetails = (title) => {
    switch (title.toLowerCase()) {
      case "students":
        return {
          icon: <FiUsers className="w-6 h-6" />,
          bgColor: "bg-indigo-50",
          textColor: "text-indigo-600",
          borderColor: "border-indigo-100"
        };
      case "instructors":
        return {
          icon: <FiUsers className="w-6 h-6" />,
          bgColor: "bg-emerald-50",
          textColor: "text-emerald-600",
          borderColor: "border-emerald-100"
        };
      case "courses":
      default:
        return {
          icon: <FiBookOpen className="w-6 h-6" />,
          bgColor: "bg-violet-50",
          textColor: "text-violet-600",
          borderColor: "border-violet-100"
        };
    }
  };

  const details = getCardDetails(title);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm shadow-slate-100/40 flex items-center justify-between hover:shadow-md hover:border-slate-200/60 transition-all duration-200">
      <div>
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider">
          {title}
        </h3>
        <h2 className="text-3xl font-extrabold text-slate-800 mt-2 tracking-tight">
          {value}
        </h2>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${details.bgColor} ${details.textColor} ${details.borderColor}`}>
        {details.icon}
      </div>
    </div>
  );
}