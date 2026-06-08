import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export const OpenRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth);
  return token === null ? children : <Navigate to="/dashboard/my-profile" />;
};
