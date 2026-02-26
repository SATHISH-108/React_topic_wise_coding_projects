// . useEffect will excuite after excuition of return statement
//. For Fetching purpose we use UseEffect Method
// . useEffect will excuite on every render
// . If there is no depency in the useEffect method then component is re-render/render/mount on every update (every time)
// componentDidMount():-
// if dependency is an empty array then useEffect will excuite only one time after excuition of return statement

//componentDidUpdate():-
// if i put the state value in the dependency then useEffect will excuite everytime when we update the statevalue

//componentWillUnmount():-
// it will excuite only when component is un-mounted

//1 one
// import React, { useEffect, useState } from "react";

// export default function UseEffect1() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     console.log("From UseEffect Method");
//   });
//   return (
//     <div>
//       <h1>UseEffect Component</h1>
//     </div>
//   );
// }

// 2 one

// import React, { useEffect, useState } from "react";

// export default function UseEffect1() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     console.log("UseEffect will execuite on every render");
//   });
//   return (
//     <div>
//       <h1>UseEffect Component</h1>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </div>
//   );
// }

//3 one

// import React, { useEffect, useState } from "react";

// export default function UseEffect1() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     console.log("UseEffect will execuite on every render", count);
//   });
//   return (
//     <div>
//       <h1>UseEffect Component</h1>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </div>
//   );
// }

//4th one   ComponentDidMount

// import React, { useEffect, useState } from "react";

// export default function UseEffect1() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     console.log("UseEffect will execuite on every render", count);
//   }, []);
//   return (
//     <div>
//       <h1>UseEffect Component</h1>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </div>
//   );
// }

// 5th one componentDidUpdate()

import React, { useEffect, useState } from "react";

export default function UseEffect1() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("UseEffect will execuite on every render", count);
  }, [count]);
  return (
    <div>
      <h1>UseEffect Component</h1>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
