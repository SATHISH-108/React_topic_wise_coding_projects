// import React from "react";
// import { appContext } from "./Context";
// export default function GrandChild() {
//   return (
//     <div>
//       <hr />
//       <appContext.Consumer>
//         {(value) => (
//           <div>
//             <input
//               type="password"
//               placeholder="ENTER PASSWORD"
//               onChange={(e) => value.setPassword(e.target.value)}
//             />

/* <hr/>
<p>{value.password}</p> */

//           </div>
//         )}
//       </appContext.Consumer>
//     </div>
//   );
// }

//3. without using Consumer

import React, { useContext } from "react";
import { useGlobalContext } from "./Context";
export default function GrandChild() {
  let cont = useContext(useGlobalContext);
  console.log(cont);
  return (
    <div>
      <p>{cont}</p>
    </div>
  );
}
