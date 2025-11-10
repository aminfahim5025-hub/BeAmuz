import React from "react";
import "./CategorySection.css";
import { FaCode, FaPalette, FaChartLine, FaRobot, FaLanguage, FaCamera } from "react-icons/fa";

const CategorySection = () => {
  const data = [
    {
      icon: <FaCode />,
      title: "Programming",
      desc: "Learn to code in JavaScript, Python, C++, and more.",
    },
    {
      icon: <FaPalette />,
      title: "Design",
      desc: "Master graphic design, UI/UX, and creative tools.",
    },
    {
      icon: <FaChartLine />,
      title: "Business",
      desc: "Gain business strategy, marketing, and finance skills.",
    },
    {
      icon: <FaRobot />,
      title: "Artificial Intelligence",
      desc: "Dive into AI, ML, and data science fundamentals.",
    },
    {
      icon: <FaLanguage />,
      title: "Languages",
      desc: "Improve your English, French, or other languages.",
    },
    {
      icon: <FaCamera />,
      title: "Photography",
      desc: "Capture amazing moments with professional techniques.",
    },
  ];

  return (
    <section className="categories">
      <h2>Explore Top Categories</h2>
      <div className="category-grid">
        {data.map((cat, index) => (
          <div className="category-card" key={index}>
            <div className="icon">{cat.icon}</div>
            <h3>{cat.title}</h3>
            <p>{cat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
