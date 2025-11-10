import React from "react";
import "./Home.css";
import Hero from "../components/Hero/Hero";
import CategorySection from "../components/CategorySection/CategorySection";
import PopularCourses from "../components/PopularCourses/PopularCourses";

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <CategorySection />
      <PopularCourses />
    </div>
  );
}
