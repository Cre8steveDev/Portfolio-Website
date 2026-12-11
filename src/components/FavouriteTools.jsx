import React from "react";
import FigmaLogo from "../assets/logos/figma_logo.png";
import SketchLogo from "../assets/logos/sketch_logo.webp";
import PhotoshopLogo from "../assets/logos/photoshop_logo.webp";
import AELogo from "../assets/logos/after_effects_logo.webp";
import StoryBookLogo from "../assets/logos/storybooks_logo.webp";
import InvisionLogo from "../assets/logos/invision_logo.png";

import "./FavouriteTools.css";
import ToolCard from "./ToolCard";

const TOOLS = [
  { image: FigmaLogo, percent: "98%", text: "Figma" },
  { image: SketchLogo, percent: "92%", text: "Sketch" },
  { image: PhotoshopLogo, percent: "90%", text: "Photoshop" },
  { image: AELogo, percent: "85%", text: "After Effects" },
  { image: StoryBookLogo, percent: "90%", text: "Storybook" },
  { image: InvisionLogo, percent: "95%", text: "InVision" },
];

const FavouriteTools = () => {
  return (
    <section className="favourite-tools-section">
      <h4 className="tools-subheadline">- My Favourite Tools</h4>
      <h1 className="title">
        <span>Exploring the Tools</span> <br /> Behind My Designs
      </h1>

      <div className="tools-list">
        {TOOLS.map((tool, index) => (
          <ToolCard
            key={index}
            image={tool.image}
            percent={tool.percent}
            text={tool.text}
          />
        ))}
      </div>
    </section>
  );
};

export default FavouriteTools;
