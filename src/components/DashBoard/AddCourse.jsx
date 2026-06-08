import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { apiConnector } from "../../services/apiconnector";
import { courseEndpoints } from "../../services/apis";
import { toast } from "react-hot-toast";

const AddCourse = () => {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    courseName: "", courseDescription: "", whatYouWillLearn: "",
    price: "", tag: "", category: "", instructions: "",
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const toastId = toast.loading("Creating course...");
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => data.append(k, v));
      const res = await apiConnector("POST", courseEndpoints.CREATE_COURSE_API, data, {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      });
      if (!res?.data?.success) throw new Error(res?.data?.message);
      toast.success("Course created successfully!");
      navigate("/dashboard/my-courses");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to create course");
    }
    toast.dismiss(toastId);
  };

  return (
    <div className="text-richblack-5 p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Add New Course</h1>
      <p className="text-richblack-300 mb-8">Create a personalized, AI-enhanced course for your students</p>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {["Course Info", "Content", "Publish"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i + 1 <= step ? "text-white" : "bg-richblack-700 text-richblack-400"}`}
              style={i + 1 <= step ? { background: "#FF1F6A" } : {}}>
              {i + 1}
            </div>
            <span className={`text-sm ${i + 1 <= step ? "text-richblack-100" : "text-richblack-500"}`}>{s}</span>
            {i < 2 && <div className="w-8 h-px bg-richblack-600 mx-1" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="bg-richblack-800 rounded-2xl p-8 border border-richblack-700 flex flex-col gap-5">
        {step === 1 && (
          <>
            <div>
              <label className="text-richblack-200 text-sm block mb-1">Course Title *</label>
              <input name="courseName" value={formData.courseName} onChange={handleChange} required placeholder="e.g. Complete Web Development Bootcamp"
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
            </div>
            <div>
              <label className="text-richblack-200 text-sm block mb-1">Course Description *</label>
              <textarea name="courseDescription" value={formData.courseDescription} onChange={handleChange} required rows={4} placeholder="Describe what students will learn..."
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-richblack-200 text-sm block mb-1">Price (₹) *</label>
                <input name="price" type="number" value={formData.price} onChange={handleChange} required placeholder="0"
                  className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
              </div>
              <div>
                <label className="text-richblack-200 text-sm block mb-1">Category *</label>
                <input name="category" value={formData.category} onChange={handleChange} required placeholder="e.g. Programming"
                  className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
              </div>
            </div>
            <div>
              <label className="text-richblack-200 text-sm block mb-1">Tags (comma separated)</label>
              <input name="tag" value={formData.tag} onChange={handleChange} placeholder="e.g. HTML, CSS, JavaScript"
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm" />
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div>
              <label className="text-richblack-200 text-sm block mb-1">What Students Will Learn *</label>
              <textarea name="whatYouWillLearn" value={formData.whatYouWillLearn} onChange={handleChange} required rows={5} placeholder="List the key outcomes (one per line)..."
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm resize-none" />
            </div>
            <div>
              <label className="text-richblack-200 text-sm block mb-1">Instructions / Requirements</label>
              <textarea name="instructions" value={formData.instructions} onChange={handleChange} rows={3} placeholder="Prerequisites or instructions for students..."
                className="w-full bg-richblack-700 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-5 focus:outline-none focus:border-yellow-50 text-sm resize-none" />
            </div>
            <div className="p-4 rounded-xl border border-richblack-600" style={{ background: "rgba(255,31,106,0.05)" }}>
              <p className="text-sm text-richblack-300">📁 After creating the course, you can add sections and video lectures from the <strong className="text-richblack-100">Edit Course</strong> page.</p>
            </div>
          </>
        )}
        {step === 3 && (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🚀</div>
            <h2 className="text-xl font-semibold mb-2">Ready to Publish?</h2>
            <p className="text-richblack-300 mb-2">Review your course details before submitting.</p>
            <div className="text-left bg-richblack-700 rounded-xl p-4 mt-4 text-sm">
              <p><span className="text-richblack-400">Title:</span> <span className="text-richblack-100">{formData.courseName}</span></p>
              <p className="mt-1"><span className="text-richblack-400">Price:</span> <span className="text-yellow-50 font-semibold">₹{formData.price}</span></p>
              <p className="mt-1"><span className="text-richblack-400">Category:</span> <span className="text-richblack-100">{formData.category}</span></p>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-4">
          {step > 1 && (
            <button type="button" onClick={() => setStep(step - 1)}
              className="px-6 py-2 rounded-lg border border-richblack-600 text-richblack-200 text-sm hover:bg-richblack-700">
              ← Back
            </button>
          )}
          {step < 3 ? (
            <button type="button" onClick={() => setStep(step + 1)} className="ml-auto px-6 py-2 rounded-lg text-white text-sm font-semibold" style={{ background: "#FF1F6A" }}>
              Next →
            </button>
          ) : (
            <button type="submit" className="ml-auto px-8 py-2 rounded-lg text-white text-sm font-bold" style={{ background: "#FF1F6A" }}>
              Create Course 🚀
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
export default AddCourse;
