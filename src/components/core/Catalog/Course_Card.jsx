import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../../reducer/cartSlice";
import { toast } from "react-hot-toast";
import { ACCOUNT_TYPE } from "../../../utils/constants";

export const Course_Card = ({ course }) => {
  const { user } = useSelector((state) => state.profile);
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) { toast.error("Please login to add to cart"); return; }
    if (user.accountType === ACCOUNT_TYPE.INSTRUCTOR) { toast.error("Instructors can't buy courses"); return; }
    dispatch(addToCart(course));
    toast.success("Added to cart!");
  };

  return (
    <Link to={`/course/${course._id}`} className="bg-richblack-800 rounded-xl overflow-hidden border border-richblack-700 hover:border-pink-400 transition-all group block">
      <div className="relative">
        <img src={course.thumbnail} alt={course.courseName} className="w-full h-40 object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all" />
      </div>
      <div className="p-4">
        <h3 className="text-richblack-5 font-semibold text-sm mb-1 line-clamp-2">{course.courseName}</h3>
        <p className="text-richblack-400 text-xs mb-3">{course.instructor?.firstName} {course.instructor?.lastName}</p>
        <div className="flex items-center justify-between">
          <span className="text-yellow-50 font-bold">₹{course.price}</span>
          <button onClick={handleAddToCart} className="text-xs px-3 py-1 rounded-lg text-white font-semibold" style={{ background: "#FF1F6A" }}>
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};
