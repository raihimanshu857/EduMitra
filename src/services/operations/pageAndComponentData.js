import { apiConnector } from "../apiconnector";
import { catalogData, categories, courseEndpoints, ratingsEndpoints } from "../apis";
import { toast } from "react-hot-toast";

export const getCatalogPageData = async (categoryId) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", catalogData.CATALOGPAGEDATA_API, { categoryId });
    if (!response?.data?.success) throw new Error("Could not fetch category page data");
    result = response?.data?.data;
  } catch (error) {
    toast.error(error.message);
  }
  toast.dismiss(toastId);
  return result;
};

export const getAllCategories = async () => {
  let result = [];
  try {
    const response = await apiConnector("GET", categories.CATEGORIES_API);
    if (!response?.data?.success) throw new Error("Could not fetch categories");
    result = response?.data?.data;
  } catch (error) {
    console.log(error);
  }
  return result;
};

export const getCourseDetails = async (courseId) => {
  let result = null;
  const toastId = toast.loading("Loading...");
  try {
    const response = await apiConnector("POST", courseEndpoints.COURSE_DETAILS_API, { courseId });
    if (!response?.data?.success) throw new Error(response?.data?.message);
    result = response?.data;
  } catch (error) {
    toast.error(error.message);
  }
  toast.dismiss(toastId);
  return result;
};

export const getAllReviews = async () => {
  let result = [];
  try {
    const response = await apiConnector("GET", ratingsEndpoints.REVIEWS_DETAILS_API);
    if (!response?.data?.success) throw new Error(response?.data?.message);
    result = response?.data?.data;
  } catch (error) {
    console.log(error);
  }
  return result;
};
