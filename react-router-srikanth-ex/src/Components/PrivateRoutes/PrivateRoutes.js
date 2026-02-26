// private routes is nothing but a protected Route
import React from "react";
import { Navigate, Route } from "react-router-dom";
import { useAuth } from "../Authentication/Auth";
export default function PrivateRoutes({ children }) {
  const { user, login, logout } = useAuth();
  if (!user?.name || !user?.email) {
    return <Navigate to="/login" />;
  }
  return children;
}
