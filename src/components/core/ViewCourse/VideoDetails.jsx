import { useParams } from "react-router-dom";

const VideoDetails = () => {
  const { courseId, sectionId, subSectionId } = useParams();
  return (
    <div className="flex min-h-screen">
      <div className="flex-1 p-8">
        <div className="bg-richblack-800 rounded-2xl aspect-video flex items-center justify-center mb-6 border border-richblack-700">
          <div className="text-center text-richblack-400">
            <div className="text-6xl mb-4">▶️</div>
            <p>Video Player</p>
            <p className="text-xs mt-1">Sub-section: {subSectionId}</p>
          </div>
        </div>
        <div className="bg-richblack-800 rounded-xl p-6 border border-richblack-700">
          <h2 className="text-xl font-semibold text-richblack-5 mb-2">Video Title</h2>
          <p className="text-richblack-300 text-sm">Connect your backend to load video content from course {courseId}, section {sectionId}.</p>
        </div>
      </div>
    </div>
  );
};
export default VideoDetails;
