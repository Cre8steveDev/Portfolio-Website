import { Star } from "lucide-react";
import "./Skilllist.css";

const SKILLS = [
  "App Deveopment",
  "Website Design",
  "ICT Training",
  "UI/UX Design",
  "Digital Marketing",
  "Search Engine Expert",
];

const SkillList = () => {
  return (
    <div className="skill-list-container">
      <section className="rotate"></section>
      <section className="content">
        {SKILLS.map((skill, index) => (
          <div key={index} className="skill-item">
            <Star /> {skill}
          </div>
        ))}
      </section>
    </div>
  );
};

export default SkillList;
