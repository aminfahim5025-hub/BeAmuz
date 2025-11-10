import React, { useState } from "react";
import CourseCard from "../../components/CourseCard/CourseCard";
import "../../components/CourseCard/CourseCard.css";
// import htmlcss  from  "../../assets/images/html&css.png"
// import javaScript from "../../assets/images/javaScript.png"
// import react from "../../assets/images/react.png"
// import  nodejs from "../../assets/images/nodejs.png"

export default function Courses() {
  const [search, setSearch] = useState("");

  const courses = [
    {
      id: 1,
      title: "React Course: From Beginner to Pro",
      teacher: "Ali Ahmadi",
      views: "12,500",
      thumbnail: "https://via.placeholder.com/300x200?text=React+Course",
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      teacher: "Zahra Sadat",
      views: "8,400",
      thumbnail: "https://via.placeholder.com/300x200?text=JavaScript",
    },
    {
      id: 3,
      title: "Web Design with HTML & CSS",
      teacher: "Hamid Rasouli",
      views: "9,700",
      thumbnail: "https://via.placeholder.com/300x200?text=HTML+%26+CSS",
    },
  ];

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="courses-page">
      <h2 className="section-title">All Courses</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="course-list">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </section>
  );
}
