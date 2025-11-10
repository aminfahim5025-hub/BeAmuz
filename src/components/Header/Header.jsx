import React, { useState } from "react";
import "./Header.css";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <h2>BeAmuz</h2>
      </div>

      {/* Search Bar (کامپوننت جدا) */}
      <div className="search-container">
        <SearchBar />
      </div>

      {/* Navbar (کامپوننت جدا) */}
      <Navbar menuOpen={menuOpen} />

      {/* Right Side */}
      <div className="header-right">
        <FaShoppingCart className="icon cart" />
        <a href="#" className="login-btn">Login</a>
        <a href="#" className="signup-btn">Sign Up</a>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </header>
  );
}
