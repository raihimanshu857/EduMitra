import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../../reducer/profileSlice";
import { toast } from "react-hot-toast";

export const Settings = () => {
  const { user } = useSelector((state) => state.profile);
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    dateOfBirth: user?.additionalDetails?.dateOfBirth || "",
    gender: user?.additionalDetails?.gender || "",
    contactNumber: user?.additionalDetails?.contactNumber || "",
    about: user?.additionalDetails?.about || "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = {
      ...user,
      firstName: form.firstName,
      lastName: form.lastName,
      additionalDetails: {
        ...user?.additionalDetails,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        contactNumber: form.contactNumber,
        about: form.about,
      },
    };
    dispatch(setUser(updatedUser));
    localStorage.setItem("user", JSON.stringify(updatedUser));
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="text-richblack-5 p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">Account Settings</h1>

      {/* Profile Photo */}
      <div className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700 mb-6">
        <h2 className="text-lg font-semibold mb-4">Profile Picture</h2>
        <div className="flex items-center gap-6">
          <img
            src={user?.image || `https://api.dicebear.com/5.x/initials/svg?seed=${user?.firstName}`}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <p className="text-richblack-300 text-sm mb-2">Profile pictures are managed via your account settings on the server.</p>
            <p className="text-richblack-500 text-xs">Supported formats: JPG, PNG (max 5MB)</p>
          </div>
        </div>
      </div>

      {/* Profile Info Form */}
      <form onSubmit={handleSubmit} className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700 mb-6">
        <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-richblack-200 text-sm block mb-1">First Name</label>
            <input name="firstName" value={form.firstName} onChange={handleChange}
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Last Name</label>
            <input name="lastName" value={form.lastName} onChange={handleChange}
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Date of Birth</label>
            <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange}
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Gender</label>
            <select name="gender" value={form.gender} onChange={handleChange}
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm">
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Non-binary</option>
              <option>Prefer not to say</option>
            </select>
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Phone Number</label>
            <input name="contactNumber" value={form.contactNumber} onChange={handleChange} placeholder="+91 XXXXXXXXXX"
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
          </div>
        </div>
        <div className="mb-6">
          <label className="text-richblack-200 text-sm block mb-1">About</label>
          <textarea name="about" value={form.about} onChange={handleChange} rows={3} placeholder="Tell us about yourself..."
            className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm resize-none" />
        </div>
        <div className="flex gap-3 justify-end">
          <button type="button" className="px-6 py-2 rounded-lg border border-richblack-600 text-richblack-200 text-sm hover:bg-richblack-700">Cancel</button>
          <button type="submit" className="px-6 py-2 rounded-lg text-white text-sm font-semibold" style={{ background: "#FF1F6A" }}>Save Changes</button>
        </div>
      </form>
    </div>
  );
};
