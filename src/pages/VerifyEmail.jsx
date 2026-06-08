import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signUp } from "../services/operations/authAPI";
import { sendOtp } from "../services/operations/authAPI";

export const VerifyEmail = () => {
  const [otp, setOtp] = useState("");
  const { signupData } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!signupData) navigate("/signUp");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { accountType, firstName, lastName, email, password, confirmPassword } = signupData;
    dispatch(signUp(accountType, firstName, lastName, email, password, confirmPassword, otp, navigate));
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-richblack-900 px-4">
      <div className="w-full max-w-md bg-richblack-800 rounded-2xl p-8 border border-richblack-700">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">📧</div>
          <h1 className="text-2xl font-bold text-richblack-5">Verify Your Email</h1>
          <p className="text-richblack-300 mt-2 text-sm">
            We've sent a 6-digit OTP to{" "}
            <span className="text-yellow-50">{signupData?.email}</span>
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="text-richblack-200 text-sm block mb-1">Enter OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              required
              className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 text-center text-2xl tracking-widest focus:outline-none focus:border-yellow-50 transition-colors"
            />
          </div>
          <button type="submit" className="w-full py-3 rounded-lg font-bold text-white text-lg" style={{ background: "#FF1F6A" }}>
            Verify OTP
          </button>
          <button
            type="button"
            onClick={() => dispatch(sendOtp(signupData.email, navigate))}
            className="text-yellow-50 text-sm hover:underline"
          >
            Resend OTP
          </button>
        </form>
      </div>
    </div>
  );
};
