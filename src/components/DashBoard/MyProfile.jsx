import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export const MyProfile = () => {
  const { user } = useSelector((state) => state.profile);

  return (
    <div className="text-richblack-5 p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      {/* Profile Header */}
      <div className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700 mb-6">
        <div className="flex items-center gap-6">
          <img
            src={user?.image || `https://api.dicebear.com/5.x/initials/svg?seed=${user?.firstName} ${user?.lastName}`}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-4 border-richblack-600"
          />
          <div>
            <h2 className="text-2xl font-bold">{user?.firstName} {user?.lastName}</h2>
            <p className="text-richblack-300">{user?.email}</p>
            <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full font-semibold" style={{ background: "rgba(255,31,106,0.15)", color: "#FF1F6A", border: "1px solid rgba(255,31,106,0.3)" }}>
              {user?.accountType}
            </span>
          </div>
          <Link to="/dashboard/settings" className="ml-auto px-4 py-2 rounded-lg text-sm border border-richblack-600 text-richblack-200 hover:bg-richblack-700 transition-colors">
            Edit Profile
          </Link>
        </div>
      </div>

      {/* Info sections */}
      {[
        { title: "Personal Information", fields: [
          { label: "First Name", value: user?.firstName },
          { label: "Last Name", value: user?.lastName },
          { label: "Email", value: user?.email },
          { label: "Gender", value: user?.additionalDetails?.gender || "Not specified" },
        ]},
        { title: "Additional Information", fields: [
          { label: "Date of Birth", value: user?.additionalDetails?.dateOfBirth || "Not specified" },
          { label: "Phone Number", value: user?.additionalDetails?.contactNumber || "Not specified" },
          { label: "About", value: user?.additionalDetails?.about || "Not specified" },
        ]},
      ].map((section) => (
        <div key={section.title} className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{section.title}</h3>
            <Link to="/dashboard/settings" className="text-xs text-yellow-50 hover:underline">Edit ✏️</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {section.fields.map((f) => (
              <div key={f.label}>
                <p className="text-richblack-400 text-xs mb-1">{f.label}</p>
                <p className="text-richblack-100 text-sm">{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
