import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { logout } from "../../services/operations/authAPI";
import { ACCOUNT_TYPE } from "../../utils/constants";

export const NavBar = () => {
  const { user } = useSelector((state) => state.profile);
  const { totalItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="flex h-14 items-center justify-between border-b border-richblack-700 px-8 bg-richblack-900 z-50 relative">
      <Link to="/" className="font-bold text-xl" style={{ color: "#FF1F6A" }}>
        Edumitra
      </Link>
      <div className="flex gap-6 text-richblack-100 text-sm items-center">
        <Link to="/about" className="hover:text-yellow-50 transition-colors">About</Link>
        <Link to="/contact" className="hover:text-yellow-50 transition-colors">Contact</Link>
        {!user ? (
          <>
            <Link to="/login" className="border border-richblack-700 px-4 py-1 rounded hover:bg-richblack-800 transition-colors">
              Log In
            </Link>
            <Link to="/signUp" className="bg-yellow-50 text-richblack-900 px-4 py-1 rounded font-semibold hover:bg-yellow-100 transition-colors">
              Sign Up
            </Link>
          </>
        ) : (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 text-yellow-50"
            >
              <img
                src={user.image || `https://api.dicebear.com/5.x/initials/svg?seed=${user.firstName}`}
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
              />
              <span>{user.firstName}</span>
              <span>▾</span>
            </button>
            {dropdownOpen && (
              <div className="absolute right-0 top-10 w-48 bg-richblack-800 border border-richblack-700 rounded-lg shadow-lg z-50">
                <Link
                  to="/dashboard/my-profile"
                  className="block px-4 py-2 text-richblack-100 hover:bg-richblack-700 rounded-t-lg"
                  onClick={() => setDropdownOpen(false)}
                >
                  My Profile
                </Link>
                <Link
                  to="/dashboard/settings"
                  className="block px-4 py-2 text-richblack-100 hover:bg-richblack-700"
                  onClick={() => setDropdownOpen(false)}
                >
                  Settings
                </Link>
                {user.accountType === ACCOUNT_TYPE.STUDENT && (
                  <>
                    <Link
                      to="/dashboard/enrolled-courses"
                      className="block px-4 py-2 text-richblack-100 hover:bg-richblack-700"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Enrolled Courses
                    </Link>
                    <Link
                      to="/dashboard/cart"
                      className="block px-4 py-2 text-richblack-100 hover:bg-richblack-700 flex items-center justify-between"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span>Cart</span>
                      {totalItems > 0 && (
                        <span className="bg-yellow-50 text-richblack-900 text-xs rounded-full px-2 py-0.5 font-bold">{totalItems}</span>
                      )}
                    </Link>
                  </>
                )}
                {user.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
                  <>
                    <Link to="/dashboard/instructor" className="block px-4 py-2 text-richblack-100 hover:bg-richblack-700" onClick={() => setDropdownOpen(false)}>
                      Dashboard
                    </Link>
                    <Link to="/dashboard/my-courses" className="block px-4 py-2 text-richblack-100 hover:bg-richblack-700" onClick={() => setDropdownOpen(false)}>
                      My Courses
                    </Link>
                    <Link to="/dashboard/add-course" className="block px-4 py-2 text-richblack-100 hover:bg-richblack-700" onClick={() => setDropdownOpen(false)}>
                      Add Course
                    </Link>
                  </>
                )}
                <button
                  className="block w-full text-left px-4 py-2 text-pink-300 hover:bg-richblack-700 rounded-b-lg"
                  onClick={() => { dispatch(logout(navigate)); setDropdownOpen(false); }}
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
