import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export const ViewCourse = () => {
  return (
    <div className="min-h-screen bg-richblack-900 text-richblack-5">
      <Outlet />
    </div>
  );
};
