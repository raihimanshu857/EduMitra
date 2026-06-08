import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-richblack-800 border-t border-richblack-700 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="font-bold text-xl" style={{ color: "#FF1F6A" }}>Edumitra</span>
          <p className="text-richblack-400 text-sm mt-1">Personalized Learning for Everyone</p>
        </div>
        <div className="flex gap-6 text-richblack-300 text-sm">
          <Link to="/about" className="hover:text-yellow-50">About</Link>
          <Link to="/contact" className="hover:text-yellow-50">Contact</Link>
        </div>
        <p className="text-richblack-500 text-sm">© 2024 Edumitra. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
