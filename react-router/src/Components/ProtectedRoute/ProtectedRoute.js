import { Navigate } from "react-router-dom";
//  import { useNavigate } from "react-router-dom";
// dont use {useNavigate} method for ProtectedRoute it gives error and unwanted behaviour
//  in ProtectedRoute use Navigate only
export default function ProtectedRoute({ children, user }) {
  if (!user) {
    // if user is not exist !user
    return <Navigate to="/login" />;
  }
  return children;
}
