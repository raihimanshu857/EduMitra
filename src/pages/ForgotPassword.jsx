import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getPasswordResetToken } from "../services/operations/authAPI";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(getPasswordResetToken(email, setEmailSent));
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-richblack-900 px-4">
      <div className="w-full max-w-md bg-richblack-800 rounded-2xl p-8 border border-richblack-700">
        {!emailSent ? (
          <>
            <h1 className="text-2xl font-bold text-richblack-5 mb-2">Forgot Password?</h1>
            <p className="text-richblack-300 text-sm mb-6">Enter your registered email to receive a reset link.</p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email" required
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 placeholder-richblack-400 focus:outline-none focus:border-yellow-50"
              />
              <button type="submit" className="w-full py-3 rounded-lg font-bold text-white" style={{ background: "#FF1F6A" }}>
                Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="text-5xl mb-4">✉️</div>
            <h1 className="text-2xl font-bold text-richblack-5 mb-2">Email Sent!</h1>
            <p className="text-richblack-300 text-sm mb-6">Check your inbox at <span className="text-yellow-50">{email}</span> for the reset link.</p>
            <button onClick={() => dispatch(getPasswordResetToken(email, setEmailSent))}
              className="text-yellow-50 text-sm hover:underline">Resend Email</button>
          </div>
        )}
        <Link to="/login" className="block text-center text-richblack-300 mt-6 text-sm hover:text-yellow-50">← Back to Login</Link>
      </div>
    </div>
  );
};
export default ForgotPassword;
