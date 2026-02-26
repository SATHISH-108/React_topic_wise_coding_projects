import React from "react";
import { SectionTitle, SkillsCard } from "../index";
import { skills } from "../../Data/Data";
const Skills = () => {
  return (
    <div className="py-20 align-element" id="skills">
      <SectionTitle text="tech stack" />
      <div className="grid md:grid-cols-2 gap-8 py-16">
        {skills.map((skill) => {
          return <SkillsCard id={skill.id} {...skill} />;
        })}
      </div>
    </div>
  );
};

export default Skills;
