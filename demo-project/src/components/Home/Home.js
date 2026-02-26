import React from "react";
import Header from "../Header/Header";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        paddingTop: "100px",
      }}
    >
      <h2 style={{ paddingBottom: "10px" }}>Welcome to Home Page</h2>
      <Link to="/login">
        <button
          style={{
            background: "black",
            color: "white",
            width: "120px",
            padding: "8px",
            borderColor: "transparent",
            borderRadius: "10px",
          }}
        >
          Started
        </button>
      </Link>
    </div>
  );
}
