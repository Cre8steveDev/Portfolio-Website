import React from "react";

const ToolCard = ({ image, percent, text }) => {
  return (
    <section className="tool-card">
      <div className="top-card">
        <img src={image} alt="" />
        <h2>{percent}</h2>
      </div>
      <h3>{text}</h3>
    </section>
  );
};

export default ToolCard;
