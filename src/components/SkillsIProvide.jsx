import {
  ArrowRight,
  ArrowUpRight,
  AppWindow,
  PanelsTopLeft,
  PenTool,
} from "lucide-react";
import { Link } from "react-router-dom";
import MainButton from "./MainButton";
import "./SkillsIProvide.css";

const services = [
  {
    title: "UI/UX Design",
    description:
      "Thoughtful, user-friendly interfaces designed to make every interaction feel effortless.",
    Icon: PanelsTopLeft,
  },
  {
    title: "Application Design",
    description:
      "Intuitive application experiences that bring your product ideas to life.",
    Icon: PenTool,
  },
  {
    title: "Website Design",
    description:
      "Responsive, polished websites that help your brand make a lasting impression.",
    Icon: AppWindow,
  },
];

const SkillsIProvide = () => {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <div className="services-container">
        <div className="services-header">
          <div className="services-title-group">
            <p className="services-eyebrow">Services</p>
            <h2 className="services-title" id="services-title">
              <span>Services</span> I Provide
            </h2>
          </div>
          <MainButton
            link="/services"
            text="View All Services"
            icon={<ArrowRight size={20} aria-hidden="true" />}
          />
        </div>

        <div className="services-grid">
          {services.map(({ title, description, Icon }) => (
            <article className="service-card" key={title}>
              <div className="service-icon" aria-hidden="true">
                <Icon size={28} strokeWidth={2.2} />
              </div>
              <h3 className="service-card-title">{title}</h3>
              <p className="service-card-description">{description}</p>
              <Link className="service-learn-more" to="/services">
                Learn more
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsIProvide;
