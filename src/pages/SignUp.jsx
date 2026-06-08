import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { sendOtp } from "../services/operations/authAPI";
import { setSignupData } from "../reducer/authSlice";
import { ACCOUNT_TYPE } from "../utils/constants";

export const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", password: "", confirmPassword: "",
  });
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    dispatch(setSignupData({ ...formData, accountType }));
    dispatch(sendOtp(formData.email, navigate));
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-richblack-900 px-4 py-8">
      <div className="w-full max-w-md bg-richblack-800 rounded-2xl p-8 border border-richblack-700 shadow-2xl">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-richblack-5">Create Account</h1>
          <p className="text-richblack-300 mt-2">Join Edumitra's personalized learning platform</p>
        </div>

        {/* Account Type Toggle */}
        <div className="flex rounded-lg bg-richblack-700 p-1 mb-6">
          {[ACCOUNT_TYPE.STUDENT, ACCOUNT_TYPE.INSTRUCTOR].map((type) => (
            <button
              key={type}
              onClick={() => setAccountType(type)}
              className={`flex-1 py-2 rounded-md text-sm font-semibold transition-all ${
                accountType === type
                  ? "text-richblack-900 shadow"
                  : "text-richblack-300 hover:text-richblack-100"
              }`}
              style={accountType === type ? { background: "#FF1F6A", color: "white" } : {}}
            >
              {type}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-richblack-200 text-sm block mb-1">First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First name" required
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-3 py-2.5 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors text-sm" />
            </div>
            <div className="flex-1">
              <label className="text-richblack-200 text-sm block mb-1">Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last name" required
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-3 py-2.5 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors text-sm" />
            </div>
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" required
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors text-sm" />
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Password</label>
            <div className="relative">
              <input type={showPass ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="Create a password" required
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors text-sm" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-richblack-400">{showPass ? "🙈" : "👁"}</button>
            </div>
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Confirm Password</label>
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password" required
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-2.5 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors text-sm" />
          </div>
          <button type="submit" className="w-full py-3 rounded-lg font-bold text-white text-lg transition-all hover:opacity-90 mt-2" style={{ background: "#FF1F6A" }}>
            Create Account
          </button>
        </form>
        <p className="text-center text-richblack-300 mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow-50 hover:underline font-semibold">Sign In</Link>
        </p>
      </div>
    </div>
  );
};
