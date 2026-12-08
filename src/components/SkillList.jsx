import { Star } from "lucide-react";
import "./Skilllist.css";

const SKILLS = [
  "App Development",
  "Website Design",
  "ICT Training",
  "UI/UX Design",
  "Digital Marketing",
  "Search Engine Expert",
];

const SkillList = () => {
  return (
    <div className="skill-list-container">
      {/* Testing something */}
      <div className="rotate" aria-hidden="true" />
      <section className="content">
        {SKILLS.map((skill) => (
          <div key={skill} className="skill-item">
            <Star aria-hidden="true" /> {skill}
          </div>
        ))}
      </section>
    </div>
  );
};

export default SkillList;
