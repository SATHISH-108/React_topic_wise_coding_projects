import React from "react";
import { useNavigate } from "react-router-dom";
export default function SuccessPage() {
  const navigate = useNavigate();
  return (
    <center>
      <h2>Successly Completed</h2>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </center>
  );
}
