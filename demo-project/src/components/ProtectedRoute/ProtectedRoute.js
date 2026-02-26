import { Navigate } from "react-router-dom";
export default function ProtectedRoute({ children, user }) {
  if (!user) {
    //if(!user.name || !user.email){
    return <Navigate to="/login" />;
  }
  return children;
}
