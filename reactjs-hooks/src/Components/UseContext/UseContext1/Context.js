//UseContext
// 1. Instead of PropDriliing we use useContext Hook if your application is small and data is simple then we use useContext Hook
// 2. By using useContext Hook we can easily pass the data throughout application
// 3 .UseContext Provides two properties 1)Provider 2)Consumer
// .Provider is used to store the value (data) of useContext
// . Consumer is used to access the value of Context
// 4 .  Insted of Consumer use Composition method is the best Practice
//5 . Composition Method won't make any problem when we working with Routes
// 6 . write Composition method in indexe.js  it is the best practice instead of write in app.js File

//1. UseContext by using Consumer Method
// import React, { useState } from "react";
// import GrandChild from "./GrandChild";
// import Message from "./Message";
// import SubChild from "./SubChild";
// export let appContext = React.createContext();
// export default function Context() {
//   const [password, setPassword] = useState();
//   return (
//     <div>
//       <appContext.Provider
//         value={{
//           username: "sathish",
//           age: 24,
//           mobileNumber: 7732059460,
//           email: "sathyacivil108@gmail.com",
//           password,
//           setPassword,
//         }}
//       >
//         <Message />
//         <SubChild />
//         <GrandChild />
//       </appContext.Provider>
//     </div>
//   );
// }

// 2. By Using Array Of Objects

// import React from "react";
// import Message from "./Message";
// export let appContext = React.createContext();
// export default function UseContext() {
//   return (
//     <div>
//       <appContext.Provider
//         value={[
//           { id: 1, name: "sathish", age: 24, location: "hyderabad" },
//           { id: 2, name: "Harish", age: 24, location: "Nalgonda" },
//           { id: 3, name: "Anitha", age: 28, location: "Chityala" },
//         ]}
//       >
//         <Message />
//       </appContext.Provider>
//     </div>
//   );
// }

//  3. without using Consumer

// import React, { useContext, useState } from "react";
// export let appContext = React.createContext();
// //custom Hooks
// export const useGlobalContext = () => {
//   return useContext(appContext);
// };
// useGlobalContext is the NamedExport  means
// (export default ani rayatlee just export const useGlobalContext() ani rasthunnam so it is the NamedExport )

// export default function AppProvider({ children }) {
//   const [password, setPassword] = useState();

//   return (
//     <div>
//       <appContext.Provider
//         value={{
//           username: "sathish",
//           age: 24,
//           mobileNumber: 7732059460,
//           email: "sathyacivil108@gmail.com",
//           password,
//           setPassword,
//         }}
//       >
//         {children}
//       </appContext.Provider>
//     </div>
//   );
// }

//4.without using Consumer Method and using array of objects

import React, { useContext } from "react";

export let appContext = React.createContext();
export const useGlobalContext = () => {
  return useContext(appContext);
};

const Context = ({ children }) => {
  return (
    <div>
      <appContext.Provider
        value={[
          { id: 1, name: "sathish", age: 24, location: "Hyderabad" },
          { id: 2, name: "Harish", age: 22, location: "Nalgonda" },
          { id: 3, name: "Anitha", age: 28, location: "Chityala" },
        ]}
      >
        {children}
      </appContext.Provider>
    </div>
  );
};
export default Context;
