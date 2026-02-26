// import React from "react";
// import { appContext } from "./Context";
// export default function SubChild() {
//   return (
//     <div>
//       <appContext.Consumer>
// {(value) => (
//     <div>
//       <input
//         type="password"
//         placeholder="ENTER PASSWORD"
//         value={value.password}
//         onChange={(e) => value.setPassword(e.target.value)}
//       />
//       <hr />
//       <p>{value.password}</p>
//     </div>
//   )}
// </appContext.Consumer>
//     </div>
//   );
// }

//  3.without using Consumer

// import React from "react";
// import { useGlobalContext } from "./Context";
// export default function SubChild() {
//   //   const { setPassword } = useGlobalContext();
//   //OR
//   const value = useGlobalContext();
//   return (
//     <div>
//       <hr />
//       <input
//         type="password"
//         placeholder="ENTER PASSWORD"
//         onChange={(e) => value.setPassword(e.target.value)}
//       />
//     </div>
//   );
// }

// //4.
import React from "react";
import { useGlobalContext } from "./Context";
export default function SubChild() {
  console.log(useGlobalContext());
  return <div>SubChild</div>;
}
