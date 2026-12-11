import React from "react";
import SectionImage from "../assets/images/section_image.png";
import MainButton from "./MainButton";
import { ArrowRight } from "lucide-react";

import "./AboutMeHome.css";

const AboutMeHome = () => {
  return (
    <section className="about-section-container">
      <div className="left">
        <img src={SectionImage} alt="" />
      </div>
      <div className="right">
        <h3>- About Me</h3>
        <h1>
          Who is <span>Stephen Omoh</span>
        </h1>

        <p className="description">
          Stephen is a renowned Benin Boy based in Edo State. He is a web
          devloper, and trains students who pay attention in class how to build
          modern web applications
        </p>

        <section className="stat-list">
          <div className="stat-card">
            <h2>600+</h2>
            <p>Project Completed</p>
          </div>

          <div className="stat-card">
            <h2>50+</h2>
            <p>Industry Covered</p>
          </div>

          <div className="stat-card">
            <h2>18+</h2>
            <p>Years of Experience</p>
          </div>
        </section>

        <section className="btn-container">
          <MainButton
            text={"Download CV"}
            icon={<ArrowRight />}
            link={"/download-cv"}
          />
          <h2>Stephen Omoh</h2>
        </section>
      </div>
    </section>
  );
};

export default AboutMeHome;
