import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { apiConnector } from "../../services/apiconnector";
import { profileEndpoints } from "../../services/apis";
import { Link } from "react-router-dom";

const EnrolledCourse = () => {
  const { token } = useSelector((state) => state.auth);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await apiConnector("GET", profileEndpoints.GET_ENROLLED_COURSES_API, null, { Authorization: `Bearer ${token}` });
        if (res?.data?.success) setCourses(res.data.data);
      } catch (err) {
        console.log(err);
      }
      setLoading(false);
    };
    fetchCourses();
  }, []);

  if (loading) return <div className="p-8 text-richblack-300">Loading enrolled courses...</div>;

  return (
    <div className="text-richblack-5 p-8">
      <h1 className="text-3xl font-bold mb-8">Enrolled Courses</h1>
      {courses.length === 0 ? (
        <div className="text-center py-20 bg-richblack-800 rounded-2xl border border-richblack-700">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-xl font-semibold mb-2">You haven't enrolled in any courses yet</h2>
          <p className="text-richblack-300 mb-6">Explore our catalog and start learning today!</p>
          <Link to="/" className="px-6 py-3 rounded-lg font-semibold text-white" style={{ background: "#FF1F6A" }}>Browse Courses</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {courses.map((course) => (
            <div key={course._id} className="bg-richblack-800 rounded-xl p-4 border border-richblack-700 flex gap-4 items-center">
              <img src={course.thumbnail} alt={course.courseName} className="w-24 h-16 object-cover rounded-lg" />
              <div className="flex-1">
                <h3 className="font-semibold">{course.courseName}</h3>
                <p className="text-richblack-400 text-sm">{course.instructor?.firstName} {course.instructor?.lastName}</p>
                <div className="mt-2 h-2 bg-richblack-700 rounded-full">
                  <div className="h-2 rounded-full" style={{ width: "35%", background: "#FF1F6A" }} />
                </div>
                <p className="text-richblack-400 text-xs mt-1">35% Complete</p>
              </div>
              <Link to={`/view-course/${course._id}`} className="px-4 py-2 rounded-lg text-sm text-white font-semibold" style={{ background: "#FF1F6A" }}>
                Continue
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default EnrolledCourse;
