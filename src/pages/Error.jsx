import { Link } from "react-router-dom";

export const Error = () => (
  <div className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center bg-richblack-900 text-richblack-5 text-center px-8">
    <div className="text-8xl mb-6">🔍</div>
    <h1 className="text-6xl font-bold mb-4" style={{ color: "#FF1F6A" }}>404</h1>
    <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
    <p className="text-richblack-300 mb-8 max-w-md">The page you're looking for doesn't exist or has been moved.</p>
    <Link to="/" className="px-8 py-3 rounded-lg font-bold text-white" style={{ background: "#FF1F6A" }}>Go Home</Link>
  </div>
);
