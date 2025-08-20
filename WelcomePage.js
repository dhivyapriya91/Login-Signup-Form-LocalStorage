import React from "react";
import { useNavigate } from "react-router-dom";

function WelcomePage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(to right, #f7971e, #ffd200)", // 🎨 different background
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#333" }}>
         Login successful!<br/>Welcome, {user?.name || "User"}!
        </h1>
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            border: "none",
            backgroundColor: "#003973",
            color: "white",
            fontSize: "16px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default WelcomePage;
