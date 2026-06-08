import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../reducer/cartSlice";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, total, totalItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemove = (courseId) => {
    dispatch(removeFromCart(courseId));
    toast.success("Removed from cart");
  };

  return (
    <div className="text-richblack-5 p-8">
      <h1 className="text-3xl font-bold mb-8">My Cart ({totalItems} items)</h1>
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-richblack-800 rounded-2xl border border-richblack-700">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-richblack-300 mb-6">Add courses to get started on your learning journey</p>
          <Link to="/" className="px-6 py-3 rounded-lg font-semibold text-white" style={{ background: "#FF1F6A" }}>Browse Courses</Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 flex flex-col gap-4">
            {cart.map((course) => (
              <div key={course._id} className="bg-richblack-800 rounded-xl p-4 border border-richblack-700 flex gap-4">
                <img src={course.thumbnail} alt={course.courseName} className="w-28 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <h3 className="font-semibold">{course.courseName}</h3>
                  <p className="text-richblack-400 text-sm">{course.instructor?.firstName} {course.instructor?.lastName}</p>
                  <p className="text-yellow-50 font-bold mt-2">₹{course.price}</p>
                </div>
                <button onClick={() => handleRemove(course._id)} className="text-pink-400 hover:text-pink-200 text-sm self-start">✕ Remove</button>
              </div>
            ))}
          </div>
          <div className="lg:w-72">
            <div className="bg-richblack-800 rounded-2xl p-6 border border-richblack-700 sticky top-4">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2 text-richblack-300 text-sm">
                <span>{totalItems} Course{totalItems > 1 ? "s" : ""}</span>
                <span>₹{total}</span>
              </div>
              <div className="border-t border-richblack-700 pt-4 mt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-yellow-50">₹{total}</span>
              </div>
              <button className="w-full mt-6 py-3 rounded-lg font-bold text-white" style={{ background: "#FF1F6A" }}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Cart;
