// import React, { useEffect, useState } from "react";
// let url = "https://jsonplaceholder.typicode.com/users";
// export default function FirstAPI() {
//   const [usersData, setUsersData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [isError, setIsError] = useState(false);
//   const makeApiCall = async (Url) => {
//     try {
//       setLoading(true);
//       setIsError(false);
//       let respone = await fetch(url);
//       let data = await respone.json();
//       setUsersData(data);
//       setLoading(false);
//     } catch (error) {
//       setLoading(false);
//       setIsError(true);
//       console.log(error);
//     }
//   };
//   useEffect(() => {
//     makeApiCall(url);
//   }, []);
//   if (isError) {
//     return <h2>Something went wrong</h2>;
//   }
//   if (loading) {
//     return <h2>Loading ...</h2>;
//   }
//   return (
//     <div>
//       <h4>USERS</h4>
/* <h4>{JSON.stringify(data)}</h4> */
//       <hr />
//       <hr />
//       {usersData.map((eachUser) => {
//         const { id, name, email, username } = eachUser;
//         return (
//           <div key={id}>
//             <p>{name}</p>
//             <p>{email}</p>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// or

import useApi from "./useApi";
let url = "https://jsonplaceholder.typicode.com/users";
export default function FirstAPI() {
  const [usersData, loading, isError] = useApi(url);
  if (isError) {
    return <h2>Something went wrong</h2>;
  }
  if (loading) {
    return <h2>Loading ...</h2>;
  }
  return (
    <div>
      <h4>USERS</h4>
      <hr />
      <hr />
      {/* <h4>{JSON.stringify(data)}</h4> */}
      {usersData.map((eachUser) => {
        const { id, name, email, username } = eachUser;
        return (
          <div key={id}>
            <p>{name}</p>
            <p>{email}</p>
          </div>
        );
      })}
    </div>
  );
}
