import React from "react";
const Count = ({ text, number }) => {
  console.log(`${text} rendered`);
  return (
    <div>
      <h4>
        {text} : {number}
      </h4>
    </div>
  );
};

export default React.memo(Count);
