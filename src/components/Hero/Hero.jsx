import React from "react";
import "./Hero.css";
import heroImg from "../../assets/images/hero-learning.jpg"

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Learn Anything, Anytime, Anywhere</h1>
        <p>
          Join thousands of learners on <span className="brand">BeAmuz</span> — 
          explore courses from expert instructors and start your journey today!
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Start Learning</button>
          <button className="btn-secondary">Browse Courses</button>
        </div>
      </div>

      <div className="hero-image">
        <img src={heroImg} alt="Learning illustration" />
      </div>
    </section>
  );
};

export default Hero;
