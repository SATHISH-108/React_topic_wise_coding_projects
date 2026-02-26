import React from "react";

export default function PaginationFooter() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "20px",
      }}
    >
      <button style={{ borderColor: "transparent" }}>Prev</button>
      <button style={{ borderColor: "transparent" }}>1</button>
      <button style={{ borderColor: "transparent" }}>2</button>
      <button style={{ borderColor: "transparent" }}>3</button>
      <button style={{ borderColor: "transparent" }}>Next</button>
    </div>
  );
}

