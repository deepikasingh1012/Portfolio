import React from "react";

export function Button({ children, onClick }) {
  return (
    <button 
      onClick={onClick}
      style={{
        padding: "8px 16px",
        borderRadius: "8px",
        border: "none",
        backgroundColor: "#4f46e5",
        color: "white",
        cursor: "pointer"
      }}
    >
      {children}
    </button>
  );
}
