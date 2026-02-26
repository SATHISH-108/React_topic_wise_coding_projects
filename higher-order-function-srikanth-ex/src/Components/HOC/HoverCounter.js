import React from "react";
import EnhancedCounter from "./EnhancedCounter";

const HoverCounter = (props) => {
  return (
    <div>
      <h2 onMouseEnter={props.incrementCount}>Hovered {props.count} times</h2>
    </div>
  );
};
export default EnhancedCounter(HoverCounter);
