import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ACCOUNT_TYPE } from "../utils/constants";
import { logout } from "../services/operations/authAPI";

export const Dashboard = () => {
  const { user } = useSelector((state) => state.profile);
  const { totalItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const studentLinks = [
    { to: "/dashboard/my-profile", label: "👤 My Profile" },
    { to: "/dashboard/enrolled-courses", label: "📚 Enrolled Courses" },
    { to: "/dashboard/cart", label: `🛒 Cart${totalItems > 0 ? ` (${totalItems})` : ""}` },
    { to: "/dashboard/settings", label: "⚙️ Settings" },
  ];

  const instructorLinks = [
    { to: "/dashboard/my-profile", label: "👤 My Profile" },
    { to: "/dashboard/instructor", label: "📊 Dashboard" },
    { to: "/dashboard/my-courses", label: "📋 My Courses" },
    { to: "/dashboard/add-course", label: "➕ Add Course" },
    { to: "/dashboard/settings", label: "⚙️ Settings" },
  ];

  const links = user?.accountType === ACCOUNT_TYPE.INSTRUCTOR ? instructorLinks : studentLinks;

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)]">
      <aside className="w-64 bg-richblack-800 border-r border-richblack-700 flex flex-col">
        <div className="p-6 border-b border-richblack-700">
          <div className="flex items-center gap-3">
            <img
              src={user?.image || `https://api.dicebear.com/5.x/initials/svg?seed=${user?.firstName}`}
              alt="Profile"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="text-richblack-5 font-semibold text-sm">{user?.firstName} {user?.lastName}</p>
              <p className="text-richblack-400 text-xs">{user?.accountType}</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg text-sm transition-all ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-richblack-300 hover:bg-richblack-700 hover:text-richblack-5"
                }`
              }
              style={({ isActive }) => isActive ? { background: "#FF1F6A" } : {}}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-richblack-700">
          <button
            onClick={() => dispatch(logout(navigate))}
            className="w-full px-4 py-3 rounded-lg text-sm text-pink-300 hover:bg-richblack-700 transition-all text-left"
          >
            🚪 Log Out
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto bg-richblack-900">
        <Outlet />
      </main>
    </div>
  );
};
