import React from "react";
import "./SearchBar.css";
import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="What do you want to learn?"
        className="search-input"
      />
      <button className="search-button">
        <FaSearch />
      </button>
    </div>
  );
}
