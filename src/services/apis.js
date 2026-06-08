const BASE_URL = process.env.REACT_APP_BASE_URL || "http://localhost:4000/api/v1";

export const endpoints = {
  SENDOTP_API: `${BASE_URL}/auth/sendotp`,
  SIGNUP_API: `${BASE_URL}/auth/signup`,
  LOGIN_API: `${BASE_URL}/auth/login`,
  RESETPASSTOKEN_API: `${BASE_URL}/auth/reset-password-token`,
  RESETPASSWORD_API: `${BASE_URL}/auth/reset-password`,
};

export const profileEndpoints = {
  GET_USER_DETAILS_API: `${BASE_URL}/profile/getUserDetails`,
  UPDATE_PROFILE_API: `${BASE_URL}/profile/updateProfile`,
  UPDATE_PROFILE_PICTURE_API: `${BASE_URL}/profile/updateDisplayPicture`,
  GET_ENROLLED_COURSES_API: `${BASE_URL}/profile/getEnrolledCourses`,
};

export const courseEndpoints = {
  GET_ALL_COURSE_API: `${BASE_URL}/course/getAllCourses`,
  COURSE_DETAILS_API: `${BASE_URL}/course/getCourseDetails`,
  GET_FULL_COURSE_DETAILS_AUTHENTICATED: `${BASE_URL}/course/getFullCourseDetails`,
  CREATE_COURSE_API: `${BASE_URL}/course/createCourse`,
  EDIT_COURSE_API: `${BASE_URL}/course/editCourse`,
  DELETE_COURSE_API: `${BASE_URL}/course/deleteCourse`,
  GET_INSTRUCTOR_COURSES_API: `${BASE_URL}/course/getInstructorCourses`,
  CREATE_SECTION_API: `${BASE_URL}/course/addSection`,
  UPDATE_SECTION_API: `${BASE_URL}/course/updateSection`,
  DELETE_SECTION_API: `${BASE_URL}/course/deleteSection`,
  CREATE_SUBSECTION_API: `${BASE_URL}/course/addSubSection`,
  UPDATE_SUBSECTION_API: `${BASE_URL}/course/updateSubSection`,
  DELETE_SUBSECTION_API: `${BASE_URL}/course/deleteSubSection`,
};

export const categories = {
  CATEGORIES_API: `${BASE_URL}/course/showAllCategories`,
};

export const catalogData = {
  CATALOGPAGEDATA_API: `${BASE_URL}/course/getCategoryPageDetails`,
};

export const ratingsEndpoints = {
  REVIEWS_DETAILS_API: `${BASE_URL}/course/getReviews`,
};

export const studentEndpoints = {
  COURSE_PAYMENT_API: `${BASE_URL}/payment/capturePayment`,
  COURSE_VERIFY_API: `${BASE_URL}/payment/verifyPayment`,
};
