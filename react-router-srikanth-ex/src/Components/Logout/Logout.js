import React from "react";
import { useAuth } from "../Authentication/Auth";

export default function Logout() {
  const { user, login, Logout } = useAuth();
  return <div>LogoutComponent</div>;
}
