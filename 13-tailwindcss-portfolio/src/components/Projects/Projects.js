import React from "react";
import { projects } from "../../Data/Data";
import { ProjectCard, SectionTitle } from "../index";
const Projects = () => {
  return (
    <div className="align-element py-20" id="projects">
      <SectionTitle text="web creations" />
      <div className="py-16 grid lg:grid-cols-2 xl:grid-cols-3 gap-10">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
