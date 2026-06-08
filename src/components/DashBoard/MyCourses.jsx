import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { apiConnector } from "../../services/apiconnector";
import { courseEndpoints } from "../../services/apis";
import { Link } from "react-router-dom";

export const MyCourses = () => {
  const { token } = useSelector((state) => state.auth);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await apiConnector("GET", courseEndpoints.GET_INSTRUCTOR_COURSES_API, null, { Authorization: `Bearer ${token}` });
        if (res?.data?.success) setCourses(res.data.data);
      } catch (err) { console.log(err); }
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <div className="p-8 text-richblack-300">Loading courses...</div>;

  return (
    <div className="text-richblack-5 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Courses</h1>
        <Link to="/dashboard/add-course" className="px-5 py-2 rounded-lg font-semibold text-white text-sm" style={{ background: "#FF1F6A" }}>
          ➕ Add Course
        </Link>
      </div>
      {courses.length === 0 ? (
        <div className="text-center py-20 bg-richblack-800 rounded-2xl border border-richblack-700">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-xl font-semibold mb-2">No courses yet</h2>
          <p className="text-richblack-300 mb-6">Create your first course and start teaching!</p>
          <Link to="/dashboard/add-course" className="px-6 py-3 rounded-lg font-semibold text-white" style={{ background: "#FF1F6A" }}>Create Course</Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-richblack-700">
                <th className="text-left py-3 px-4 text-richblack-400 font-medium">Course</th>
                <th className="text-left py-3 px-4 text-richblack-400 font-medium">Status</th>
                <th className="text-left py-3 px-4 text-richblack-400 font-medium">Price</th>
                <th className="text-left py-3 px-4 text-richblack-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c._id} className="border-b border-richblack-700 hover:bg-richblack-800">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={c.thumbnail} alt={c.courseName} className="w-16 h-10 object-cover rounded" />
                      <div>
                        <p className="font-semibold">{c.courseName}</p>
                        <p className="text-richblack-400 text-xs">{c.studentsEnrolled?.length || 0} students</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${c.status === "Published" ? "bg-green-800 text-green-200" : "bg-richblack-700 text-richblack-300"}`}>
                      {c.status || "Draft"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-yellow-50 font-semibold">₹{c.price}</td>
                  <td className="py-3 px-4">
                    <Link to={`/dashboard/edit-course/${c._id}`} className="text-blue-400 hover:underline mr-4">Edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
