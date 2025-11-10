import React from "react";
import "./PopularCourses.css";
import CourseCard from "../CourseCard/CourseCard";
import htmlcss  from  "../../assets/images/html&css.png"
import javaScript from "../../assets/images/javaScript.png"
import react from "../../assets/images/react.png"
import  nodejs from "../../assets/images/nodejs.png"

export default function PopularCourses() {
  const courses = [
    {
      id: 1,
      title: "React Course: From Beginner to Pro",
      teacher: "Ali Ahmadi",
      thumbnail: react,
      views: "12,500",
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      teacher: "Zahra Sadat",
      thumbnail: javaScript,
      views: "8,400",
    },
    {
      id: 3,
      title: "Web Design with HTML & CSS",
      teacher: "Hamid Rasouli",
      thumbnail: htmlcss,
      views: "9,700",
    },
    {
      id: 4,
      title: "Node.js for Developers",
      teacher: "Mohammad Aref",
      thumbnail: nodejs,
      views: "6,200",
    },
  ];

  return (
    <section className="popular-courses">
      <h2 className="section-title">Popular Courses</h2>
      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </section>
  );
}
