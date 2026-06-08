import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCourseDetails } from "../services/operations/pageAndComponentData";
import { addToCart } from "../reducer/cartSlice";
import { toast } from "react-hot-toast";
import Footer from "../components/common/footer";
import { ACCOUNT_TYPE } from "../utils/constants";

export const CourseDetails = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.profile);

  useEffect(() => {
    const fetch = async () => {
      const data = await getCourseDetails(courseId);
      setCourse(data?.data?.courseDetails);
      setLoading(false);
    };
    fetch();
  }, [courseId]);

  const handleAddToCart = () => {
    if (!user) { toast.error("Please login to add to cart"); return; }
    if (user.accountType === ACCOUNT_TYPE.INSTRUCTOR) { toast.error("Instructors can't buy courses"); return; }
    dispatch(addToCart(course));
    toast.success("Added to cart!");
  };

  if (loading) return <div className="min-h-screen bg-richblack-900 flex items-center justify-center text-richblack-300">Loading...</div>;
  if (!course) return <div className="min-h-screen bg-richblack-900 flex items-center justify-center text-richblack-300">Course not found</div>;

  return (
    <div className="min-h-screen bg-richblack-900 text-richblack-5 flex flex-col">
      <div className="bg-richblack-800 py-12 px-8">
        <div className="max-w-6xl mx-auto flex gap-8">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-3">{course.courseName}</h1>
            <p className="text-richblack-300 mb-4">{course.courseDescription}</p>
            <p className="text-richblack-400 text-sm">By <span className="text-yellow-50">{course.instructor?.firstName} {course.instructor?.lastName}</span></p>
          </div>
          <div className="w-80 flex-shrink-0">
            <div className="bg-richblack-900 rounded-2xl overflow-hidden border border-richblack-700">
              <img src={course.thumbnail} alt={course.courseName} className="w-full h-48 object-cover" />
              <div className="p-5">
                <p className="text-3xl font-bold text-yellow-50 mb-4">₹{course.price}</p>
                <button onClick={handleAddToCart} className="w-full py-3 rounded-lg font-bold text-white mb-3" style={{ background: "#FF1F6A" }}>
                  Add to Cart
                </button>
                <p className="text-center text-richblack-400 text-xs">30-Day Money-Back Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12 flex-1">
        <div className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700 mb-6">
          <h2 className="text-xl font-semibold mb-4">What You'll Learn</h2>
          <p className="text-richblack-300 text-sm">{course.whatYouWillLearn}</p>
        </div>

        {course.courseContent?.length > 0 && (
          <div className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700">
            <h2 className="text-xl font-semibold mb-4">Course Content</h2>
            {course.courseContent.map((section) => (
              <div key={section._id} className="mb-4">
                <h3 className="font-semibold text-richblack-100 py-2 border-b border-richblack-700">{section.sectionName}</h3>
                {section.subSection?.map((sub) => (
                  <div key={sub._id} className="flex items-center gap-3 py-2 pl-4 text-richblack-300 text-sm">
                    <span>▶️</span>
                    <span>{sub.title}</span>
                    <span className="ml-auto text-richblack-500">{sub.timeDuration}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};
