// src/pages/Studio.jsx
import React from "react";
import { Link } from "react-router-dom";

const Studio = () => {
  return (
    <div className="w-full h-screen">
      <Link
  to="/"
  className=" back-area text-decoration-none position-relative d-flex align-items-center gap-2"
  style={{
    left: "20px",
    top: "20px",
    width: "5rem",
    borderRadius: "8px",
    padding: "5px 10px",
  }}
>
  <span className="back-content d-flex align-items-center gap-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="currentColor"
      className="bi bi-arrow-left"
      viewBox="0 0 16 16"
    >
      <path
        fillRule="evenodd"
        d="M15 8a.5.5 0 0 1-.5.5H2.707l4.147 4.146a.5.5 0 0 1-.708.708l-5-5a.5.5 0 0 1 0-.708l5-5a.5.5 0 1 1 .708.708L2.707 7.5H14.5A.5.5 0 0 1 15 8z"
      />
    </svg>
    <span>Back</span>
  </span>
</Link>
      <iframe
        src="https://macaly-i4la3muxlpu6aquvs5ok9y02.macaly-app.com/templates"
        title="Studio"
        className="border-none"
        style={{ width: "100%", height: "100vh" }}
      />
    </div>
  );
};

export default Studio;
