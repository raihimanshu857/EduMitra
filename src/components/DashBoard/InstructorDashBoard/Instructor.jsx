import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export const Instructor = () => {
  const { user } = useSelector((state) => state.profile);

  const stats = [
    { label: "Total Courses", value: "0", icon: "📋" },
    { label: "Total Students", value: "0", icon: "👥" },
    { label: "Total Revenue", value: "₹0", icon: "💰" },
    { label: "Avg Rating", value: "N/A", icon: "⭐" },
  ];

  return (
    <div className="text-richblack-5 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Instructor Dashboard</h1>
        <p className="text-richblack-300 mt-1">Welcome back, {user?.firstName}! Here's your overview.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-richblack-800 rounded-xl p-5 border border-richblack-700 text-center">
            <div className="text-3xl mb-2">{s.icon}</div>
            <p className="text-2xl font-bold" style={{ color: "#FF1F6A" }}>{s.value}</p>
            <p className="text-richblack-400 text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4 flex-wrap">
          <Link to="/dashboard/add-course" className="px-6 py-3 rounded-lg font-semibold text-white text-sm" style={{ background: "#FF1F6A" }}>
            ➕ Create New Course
          </Link>
          <Link to="/dashboard/my-courses" className="px-6 py-3 rounded-lg font-semibold text-sm border border-richblack-600 text-richblack-200 hover:bg-richblack-700">
            📋 View All Courses
          </Link>
        </div>
      </div>

      <div className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700 mt-6">
        <h2 className="text-xl font-semibold mb-4">Personalized Learning Features</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: "🎯", title: "Adaptive Paths", desc: "AI creates personalized learning paths for each enrolled student" },
            { icon: "⚡", title: "Smart Difficulty", desc: "Content difficulty adapts based on student performance in real-time" },
            { icon: "📊", title: "Progress Insights", desc: "Track every student's growth with detailed analytics" },
          ].map((f) => (
            <div key={f.title} className="p-4 rounded-xl border border-richblack-600" style={{ background: "rgba(255,31,106,0.05)" }}>
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-sm mb-1" style={{ color: "#FF1F6A" }}>{f.title}</h3>
              <p className="text-richblack-400 text-xs">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
