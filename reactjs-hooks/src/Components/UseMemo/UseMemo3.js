// import React, { useState, useMemo, useEffect } from "react";

// const UseMemo3 = () => {
//   const [number, setNumber] = useState(0);
//   const [dark, setDark] = useState(false);
//   const doubleNumber = useMemo(() => slowFun(number), [number]);
//   //or
//   // const doubleNumber = useMemo(() => {
//   //   return slowFun(number);
//   // }, [number]);
//   // or
//   // const doubleNumber= slowFun(number)

//   const themeChange = useMemo(() => {
//     return {
//       background: dark ? "black" : "white",
//       color: dark ? "white" : "black",
//       padding: dark ? "5px" : null,
//     };
//   }, [dark]);
//   // const themeChange = {
//   //   background: dark ? "black" : "white",
//   //   color: dark ? "white" : "black",
//   //   padding: dark ? "5px" : null,
//   // };
//   useEffect(() => {
//     console.log("Theme Changged");
//   }, [themeChange]);
//   return (
//     <div>
//       <input
//         type="number"
//         placeholder="ENTER NUMBER"
//         onChange={(e) => setNumber(e.target.value)}
//       />
//       <br />
//       <br />
//       <button onClick={() => setDark(!dark)}>Change Theme</button>
//       <hr />
//       <div style={themeChange}>
//         <h2>The Number is : {doubleNumber}</h2>
//       </div>
//     </div>
//   );
// };
// const slowFun = (n) => {
//   for (let i = 0; i <= 1000000000; i++) {}
//   console.log("slowFun");
//   return n * n;
// };
// export default UseMemo3;



//My Code (or) My Version

import { useState, useMemo } from "react";
const Display = () => {
  const [count, setCount] = useState(1);
  const [dark, setDark] = useState(false);
  const doubleFun = useMemo(() => slowFun(count), [count]);
  return (
    <div>
      Display
      <hr />
      <p>{doubleFun}</p>
      {dark ? (
        <p style={{ backgroundColor: "black", color: "white" }}>{count}</p>
      ) : (
        <p style={{ backgroundColor: "skyblue", color: "black" }}>{count}</p>
      )}
      <button onClick={() => setCount(count + 1)}>Increment</button> &nbsp;
      &nbsp;
      <button
        onClick={() => {
          if (count > 1) {
            setCount(count - 1);
          }
        }}
      >
        Decrement
      </button>
      <br />
      <br />
      <button onClick={() => setDark(!dark)}>Change Theme</button>
    </div>
  );
};
const slowFun = (n) => {
  for (let i = 1; i <= 1000000000; i++) {}
  console.log("Slow Fun Calling");
  return n * n;
};
export default Display;
