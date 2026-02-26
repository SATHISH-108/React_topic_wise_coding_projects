import React from "react";
const Title = () => {
  console.log("title rendered");
  return <h4>Title Component</h4>;
};
export default React.memo(Title);
