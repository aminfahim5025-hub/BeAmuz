import React from "react";
import "./CourseList.css";
import CourseCard from "../CourseCard/CourseCard";

export default function CourseList({ search }) {
  const courses = [
    {
      id: 1,
      title: "React Course: From Beginner to Pro",
      teacher: "Ali Ahmadi",
      views: 12500,
      thumbnail: "https://picsum.photos/400/200?random=1",
    },
    {
      id: 2,
      title: "Advanced JavaScript",
      teacher: "Zahra Sadat",
      views: 8400,
      thumbnail: "https://picsum.photos/400/200?random=2",
    },
    {
      id: 3,
      title: "Web Design with HTML & CSS",
      teacher: "Hamad Rasouli",
      views: 9700,
      thumbnail: "https://picsum.photos/400/200?random=3",
    },
    {
      id: 4,
      title: "Node.js for Developers",
      teacher: "Mohammad Aref",
      views: 6200,
      thumbnail: "https://picsum.photos/400/200?random=4",
    },
  ];

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="course-list">
      {filteredCourses.length > 0 ? (
        filteredCourses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))
      ) : (
        <p className="no-results">No courses found</p>
      )}
    </div>
  );
}
