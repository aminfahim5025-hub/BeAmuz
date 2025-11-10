import React from "react";
import "./CourseCard.css";

export default function CourseCard({ thumbnail, title, teacher, views }) {
  return (
    <div className="course-card">
      <img src={thumbnail} alt={title} className="course-thumb" />
      <div className="course-info">
        <h3>{title}</h3>
        <p className="teacher"> Teacher :  {teacher}</p>
        <p className="views">👁 {views.toLocaleString()} Views</p>
        <button className="play-btn">Play Video</button>
      </div>
    </div>
  );
}
