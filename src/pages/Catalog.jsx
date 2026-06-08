import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCatalogPageData, getAllCategories } from "../services/operations/pageAndComponentData";
import Footer from "../components/common/footer";
import { Course_Card } from "../components/core/Catalog/Course_Card";

export const Catalog = () => {
  const { catalogName } = useParams();
  const [catalogData, setCatalogData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const load = async () => {
      const cats = await getAllCategories();
      setCategories(cats);
      const category = cats?.find((c) => c.name.split(" ").join("-").toLowerCase() === catalogName);
      if (category) {
        const data = await getCatalogPageData(category._id);
        setCatalogData(data);
      }
      setLoading(false);
    };
    load();
  }, [catalogName]);

  if (loading) return <div className="min-h-screen bg-richblack-900 flex items-center justify-center text-richblack-300">Loading...</div>;

  return (
    <div className="min-h-screen bg-richblack-900 text-richblack-5 flex flex-col">
      <div className="bg-richblack-800 py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold capitalize">{catalogName?.replace(/-/g, " ")}</h1>
          <p className="text-richblack-300 mt-2">{catalogData?.selectedCategory?.description || "Explore courses in this category"}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12 flex-1">
        <h2 className="text-xl font-semibold mb-6">Courses</h2>
        {catalogData?.selectedCategory?.courses?.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {catalogData.selectedCategory.courses.map((course) => (
              <Course_Card key={course._id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-richblack-800 rounded-2xl border border-richblack-700">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-richblack-300">No courses found in this category yet.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};
