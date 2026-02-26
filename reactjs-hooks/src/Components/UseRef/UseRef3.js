//Final Code (Telugu skillhub and my version)
//Instead of onChange eventListener we can use useRef hook for reading the input Element.
import { useRef, useEffect } from "react";
const Display = () => {
  const inputEl = useRef("");
  useEffect(() => {
    inputEl.current.focus();
  });
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(inputEl.current.value);
    // let input = (inputEl.current.value = "cheguri sathish");
    // console.log(input);
    //updating the value
    //don't update the state value directly through useRef hook its not best practice
  };
  return (
    <div>
      <form onSubmit={submitHandler}>
        <input type="text" placeholder="ENTER NAME" ref={inputEl} />
        <br />
        <br />
        <input type="submit" />
      </form>
      <hr />
    </div>
  );
};
export default Display;
