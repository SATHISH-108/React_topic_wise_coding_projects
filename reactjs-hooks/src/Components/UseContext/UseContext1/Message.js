// 1.

// import React from "react";
// import { appContext } from "./Context";
// export default function Message() {
//   return (
//     <div>
//       <appContext.Consumer>
//         {(value) => (
//           <div>
//             <p>MY NAME IS : {value.username}</p>
//             <p>MY AGE IS : {value.age}</p>
//             <p>MY MOBILE NUMBER : {value.mobileNumber}</p>
//             <p>MY EMAIL ID : {value.email}</p>
//             <p>MY PASSWORD : {value.password}</p>
//           </div>
//         )}
//       </appContext.Consumer>
//     </div>
//   );
// }

// 2. By Using array of objects

// import React from "react";
// import { appContext } from "./Context";
// export default function Message() {
//   return (
//     <div>
//       <appContext.Consumer>
//         {(users) =>
//           users.map((eachUser) => (
//             <div
//               style={{ display: "flex", justifyContent: "space-around" }}
//               key={eachUser.id}
//             >
//               <p>{eachUser.name}</p>
//               <p>{eachUser.age}</p>
//               <p>{eachUser.location}</p>
//             </div>
//           ))
//         }
//       </appContext.Consumer>
//     </div>
//   );
// }

//  3.  without using Consumer

// import React from "react";
// import { useGlobalContext } from "./Context";
// export default function Message() {
//   const { username, mobileNumber, age, email, password } = useGlobalContext();
//   return (
//     <div>
//       <p>MY NAME IS : {username}</p>
//       <p>MY AGE IS : {age}</p>
//       <p>MY MOBILE NUMBER IS : {mobileNumber}</p>
//       <p>MY EMAIL ID : {email}</p>
//       <p>MY PASSWORD : {password}</p>
//     </div>
//   );
// }

////4. without using Consumer Method and using array of objects

import { useGlobalContext } from "./Context";

const Message = () => {
  let users = useGlobalContext();
  return (
    <center>
      {users.map((eachUser) => {
        const { id, name, age, location } = eachUser;
        return (
          <div
            style={{ display: "flex", justifyContent: "space-around" }}
            key={id}
          >
            <p>{name}</p>
            <p>{age}</p>
            <p>{location}</p>
          </div>
        );
      })}
    </center>
  );
};
export default Message;
