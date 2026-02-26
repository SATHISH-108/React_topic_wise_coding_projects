import React from "react";
import { FaGithubSquare } from "react-icons/fa";
import { TbWorldWww } from "react-icons/tb";
const ProjectCard = ({ id, img, url, github, title, text }) => {
  return (
    <article
      key={id}
      className="bg-white rounded-lg shadow-md hover:shadow-lg duration-300"
    >
      <img
        src={img}
        alt={title}
        className="h-64 w-full rounded-t-lg object-cover"
      />
      <div className="capitalize p-8">
        <h2 className="text-xl tracking-wide font-medium">{title}</h2>
        <p className="text-slate-700 leading-loose">{text}</p>
        <div className="flex gap-x-4 mt-4">
          <a href={url}>
            <TbWorldWww className="h-8 w-8 text-slate-500 hover:text-black duration-300" />
          </a>
          <a href={github}>
            <FaGithubSquare className="h-8 w-8 text-slate-500  hover:text-black duration-1000" />
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
