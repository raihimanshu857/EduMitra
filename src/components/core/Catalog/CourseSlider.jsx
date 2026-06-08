import { useState } from "react";
import { Course_Card } from "./Course_Card";

const CourseSlider = ({ courses }) => {
  const [startIdx, setStartIdx] = useState(0);
  const visible = 3;
  if (!courses?.length) return <p className="text-richblack-400 text-sm">No courses available</p>;
  return (
    <div className="relative">
      <div className="grid grid-cols-3 gap-4">
        {courses.slice(startIdx, startIdx + visible).map((c) => <Course_Card key={c._id} course={c} />)}
      </div>
      <div className="flex gap-2 mt-4 justify-end">
        <button disabled={startIdx === 0} onClick={() => setStartIdx(Math.max(0, startIdx - 1))}
          className="px-3 py-1 rounded bg-richblack-700 text-richblack-300 disabled:opacity-30 hover:bg-richblack-600 text-sm">←</button>
        <button disabled={startIdx + visible >= courses.length} onClick={() => setStartIdx(startIdx + 1)}
          className="px-3 py-1 rounded bg-richblack-700 text-richblack-300 disabled:opacity-30 hover:bg-richblack-600 text-sm">→</button>
      </div>
    </div>
  );
};
export default CourseSlider;
