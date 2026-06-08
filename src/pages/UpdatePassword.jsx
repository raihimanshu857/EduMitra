import { useState } from "react";
import { useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../services/operations/authAPI";

const UpdatePassword = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ password: "", confirmPassword: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(resetPassword(formData.password, formData.confirmPassword, id, navigate));
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-richblack-900 px-4">
      <div className="w-full max-w-md bg-richblack-800 rounded-2xl p-8 border border-richblack-700">
        <h1 className="text-2xl font-bold text-richblack-5 mb-6">Reset Password</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="text-richblack-200 text-sm block mb-1">New Password</label>
            <input type="password" value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Enter new password" required
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50"
            />
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Confirm Password</label>
            <input type="password" value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="Confirm new password" required
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50"
            />
          </div>
          <button type="submit" className="w-full py-3 rounded-lg font-bold text-white" style={{ background: "#FF1F6A" }}>
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};
export default UpdatePassword;
