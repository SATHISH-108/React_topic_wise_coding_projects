//useMemo is similar to useEffect
//useEffect will excuite after excuition of return statement (like after render of the component)
//useMemo will excuite during the render of the component (like during the render of the component)
//useMemo will improves the performance of the application when we are working with complex functionalities 
// and it returns the memorized value
//useMemo hook use for calculating the complex functionality
//If i put the dependency in the useMemo hook then useMemo will excuite only one time (like first render)
//If i put the state value in the dependency then
// useMemo will excuite everytime when we update (or) change the dependency state value

// import { useEffect, useMemo } from "react";
// const Display = () => {
//   useEffect(() => {
//     console.log("From UseEffect");
//   });
//   useMemo(() => {
//     console.log("From UseMemo");
//   });
//   return (
//     <div>
//       Display
//       <hr />
//     </div>
//   );
// };
// export default Display;

//TeluguSkillHub UseMemo

// import React, { useState, useEffect, useMemo } from "react";

// export default function UseMemo1() {
//   const [effect, setEffect] = useState(0);
//   const [memo, setMemo] = useState(0);
//   useEffect(() => {
//     console.log("From UseEffect " + effect);
//   }, [effect]);
//   useMemo(() => {
//     console.log("From UseMemo " + memo);
//   }, [memo]);
//   return (
//     <div>
//       <button onClick={() => setEffect(effect + 1)}>effectIncrement</button>
//       &nbsp; &nbsp;
//       <button onClick={() => setMemo(memo + 1)}>memoIncrement</button>
//     </div>
//   );
// }

//My Code

// import { useState } from "react";
// const Display = () => {
//   const [number, setNumber] = useState(0);
//   let factorial = fact(number);
//   // console.log(factorial);
//   return (
//     <div>
//       Display
//       <hr />
//       {factorial}
//       <p>{number}</p>
//       <button onClick={() => setNumber(number + 1)}>Increment</button> &nbsp;
//       &nbsp;
//       <button
//         onClick={() => {
//           if (number > 1) {
//             setNumber(number - 1);
//           }
//         }}
//       >
//         Decrement
//       </button>
//     </div>
//   );
// };
// const fact = (number) => {
//   let factorialNumber = 1;
//   for (let i = number; i >= 1; i--) {
//     factorialNumber *= i;
//   }
//   return factorialNumber;
// };

// export default Display;


