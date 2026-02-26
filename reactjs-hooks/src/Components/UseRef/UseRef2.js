//My Code (Not Final Code)

import { useState, useEffect, useRef } from "react";
const Display = () => {
  const [name, setName] = useState("");

  const renderCount = useRef(1);
  const inputEl = useRef("");
  console.log(renderCount);
  useEffect(() => {
    renderCount.current = renderCount.current + 1;
    inputEl.current.focus();
    // inputEl.current.value = "sathya";
  });
  const submitHandler = (e) => {
    e.preventDefault();
    inputEl.current.value = "sathya"; //updating the value
    //don't update the state value directly through useRef hook its not best practice
  };
  return (
    <div>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="ENTER NAME"
          onChange={(e) => setName(e.target.value)}
          ref={inputEl}
        />
        <br />
        <br />
        <input type="submit" />
      </form>
      <hr />
      <p>{name}</p>
      <p>{renderCount.current}</p>
    </div>
  );
};
export default Display;
