// import React, { useEffect, useState } from "react";

// export default function UseEffect1() {
//   const [count, setCount] = useState(0);
//   const [toggle, setToggle] = useState(false);
//   useEffect(() => {
//     console.log("UseEffect will execuite on every render", count);
//   }, [toggle, count]);
//   return (
//     <div>
//       <h1>UseEffect Component</h1>
//       <h1 onClick={() => setToggle(!toggle)}>{toggle ? "CLOSE" : "OPEN"}</h1>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </div>
//   );
// }

//Page Width

// import React, { useState } from "react";
// import { useEffect } from "react";
// export default function UseEffcet2() {
//   const [pageWidth, setPageWidth] = useState(window.innerWidth);
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     window.addEventListener("resize", () => {
//       setPageWidth(window.innerWidth);
//     });
//     console.log("Hello I am from useEffect", count);
//   });
//   return (
//     <div>
//       <p>UseEffect2 Page</p>
//       <p>{pageWidth}</p>
//       <p>{count}</p>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </div>
//   );
// }

//My Code

import React, { useEffect, useState } from "react";

export default function UseEffcet2() {
  const [data, setData] = useState();
  const [count, setCount] = useState(0);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((resp) => resp.json())
      .then((data) => console.log(data));
  }, [count]);
  return (
    <div>
      <p>UseEffcet Page</p>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
