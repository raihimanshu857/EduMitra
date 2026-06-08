import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../services/operations/authAPI";

export const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData.email, formData.password, navigate));
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-richblack-900 px-4">
      <div className="w-full max-w-md bg-richblack-800 rounded-2xl p-8 border border-richblack-700 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-richblack-5">Welcome Back</h1>
          <p className="text-richblack-300 mt-2">Sign in to continue your learning journey</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors"
            />
          </div>
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50 transition-colors"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-richblack-400 hover:text-richblack-200"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
            <Link to="/forgot-password" className="text-xs text-yellow-50 hover:underline block text-right mt-1">
              Forgot Password?
            </Link>
          </div>
          <button type="submit" className="w-full py-3 rounded-lg font-bold text-white text-lg transition-all hover:opacity-90 mt-2" style={{ background: "#FF1F6A" }}>
            Sign In
          </button>
        </form>
        <p className="text-center text-richblack-300 mt-6 text-sm">
          Don't have an account?{" "}
          <Link to="/signUp" className="text-yellow-50 hover:underline font-semibold">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};
