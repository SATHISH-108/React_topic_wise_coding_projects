//TeluguSkillHub Youtube Channel  (My Code)

import { useState, useMemo } from "react";
const Display = () => {
  const [number, setNumber] = useState(1);
  //   // some similar to useEffect
  const [factNumber, setFactNumber] = useState(5);
  // let factorial=fact(factNumber) (without using useMemo)
  let factorial = useMemo(() => fact(factNumber), [factNumber]);
  //   // whenever i click on counter increment factorial function is calling (without using useMemo )
  // if we use useMemo then factorial function wont call again (Component wont re-render again)
  //  //If we change the number value through setNumber then only our application will be re-calculating value.

  return (
    <div>
      Display
      <hr />
      <p>{factorial}</p>
      <p>{number}</p>
      <button onClick={() => setNumber(number + 1)}>Counter Increment</button>
      &nbsp; &nbsp;
      <button onClick={() => setFactNumber(factNumber + 1)}>
        Factorial Increment{" "}
      </button>
    </div>
  );
};
const fact = (num) => {
  let factorial = 1;
  for (let i = 1; i <= num; i++) {
    factorial *= i;
  }
  console.log("Factorial Function calling");
  return factorial;
};
export default Display;
