import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { store } from "../App";

const ProtectedRoute = ({ children }) => {
  const [token] = useContext(store);

  return token ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
