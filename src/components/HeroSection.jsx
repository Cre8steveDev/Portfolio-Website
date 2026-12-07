import React from "react";
import HeroImage from "../assets/images/hero_img.png";

import "./HeroSection.css";
import MainButton from "./MainButton";
import { Link } from "react-router-dom";
import { Play } from "lucide-react";

const HeroSection = () => {
  return (
    <main className="hero-section">
      <section className="left-hero">
        <p className="subheadline">Hello There!</p>

        <h1 className="hero-title">
          I'm <span>Steven Omoh, </span>
          Website Developer. Based in Nigeria.
        </h1>

        <p className="hero-description">
          I'm an experienced Website Developer with 5+ years in the industry,
          collaborating with various companies and startups.
        </p>

        <div className="cta-buttons">
          <MainButton
            link={"/portfolio"}
            text={"View My Portfolio"}
            icon={<Play />}
          />
          <Link to="/services" className="secondary-button">
            Hire Me
          </Link>
        </div>
      </section>

      <section className="right-hero">
        <img src={HeroImage} alt="Hero" />
      </section>
    </main>
  );
};

export default HeroSection;
