import React from "react";
import "./App.css";
import reactLogo from "./assets/react-logo.svg";

function Certificate({ courseTitle, labTitle, studentId, studentName, college }) {
  return (
    <div className="certificate">
      <img src={reactLogo} className="logo" alt="React logo" />
      <h1 className="title">{courseTitle}</h1>
      <h2 className="subtitle">{labTitle}</h2>

      <div className="line">Student ID</div>
      <div className="strong">{studentId}</div>

      <div className="line">Name</div>
      <div className="strong">{studentName}</div>

      <div className="footnote">{college}</div>
    </div>
  );
}

export default function App() {
  const props = {
    courseTitle: "Welcome to Fullstack Development - I",
    labTitle: "React JS Programming Week09 Lab exercise",
    studentId: "101476000",
    studentName: "Carlos Figuera",
    college: "George Brown College, Toronto",
  };

  return (
    <div className="app certificate-wrap">
      <Certificate {...props} />
    </div>
  );
}
