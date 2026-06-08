import { useParams } from "react-router-dom";

export const EditCourse = () => {
  const { courseId } = useParams();
  return (
    <div className="text-richblack-5 p-8">
      <h1 className="text-3xl font-bold mb-4">Edit Course</h1>
      <div className="bg-richblack-800 rounded-2xl p-8 border border-richblack-700">
        <p className="text-richblack-300">Editing course ID: <span className="text-yellow-50">{courseId}</span></p>
        <p className="text-richblack-400 text-sm mt-4">Connect your backend to enable full course editing with section and sub-section management.</p>
      </div>
    </div>
  );
};
