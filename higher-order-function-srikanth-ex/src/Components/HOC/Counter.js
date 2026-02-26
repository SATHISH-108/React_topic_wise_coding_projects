import React from "react";
import EnhancedCounter from "./EnhancedCounter";
const Counter = (props) => {
  console.log(props);
  return (
    <div>
      <button onClick={props.incrementCount}>
        Counter Clicked {props.count}
      </button>
    </div>
  );
};
export default EnhancedCounter(Counter);
