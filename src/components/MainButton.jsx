import React from "react";
import "./MainButton.css";
import { Link } from "react-router-dom";

const MainButton = ({ link, text, icon }) => {
  return (
    <Link to={link}>
      <button className="main-button">
        <div className="text-left">{text}</div>
        <div className="icon-right">{icon}</div>
      </button>
    </Link>
  );
};

export default MainButton;
