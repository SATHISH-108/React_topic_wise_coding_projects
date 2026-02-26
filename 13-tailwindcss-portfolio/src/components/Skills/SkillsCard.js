import React from "react";

const SkillsCard = ({ id, title, icon, text }) => {
  return (
    <div key={id} className="">
      <span>{icon}</span>
      <h4 className="font-bold mt-6">{title}</h4>
      <p className="text-slate-500 mt-2">{text}</p>
    </div>
  );
};

export default SkillsCard;
