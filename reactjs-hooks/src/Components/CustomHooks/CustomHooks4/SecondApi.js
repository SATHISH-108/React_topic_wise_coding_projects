// import React, { useEffect, useState } from "react";
// let url = "https://jsonplaceholder.typicode.com/users";
// export default function SecondApi() {
//   const [postsData, setUsersData] = useState([]);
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

/* <h4>{JSON.stringify(postsData)}</h4> */

//       <hr />
//       <hr />
//       {postsData.map((eachUser) => {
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
let url = "https://jsonplaceholder.typicode.com/posts";
export default function FirstAPI() {
  const [postsData, loading, isError] = useApi(url);
  if (isError) {
    return <h2>Something went wrong</h2>;
  }
  if (loading) {
    return <h2>Loading ...</h2>;
  }
  return (
    <div>
      <h4>POSTS</h4>
      <hr />
      <hr />
      {/* <h4>{JSON.stringify(data)}</h4> */}
      {postsData.map((eachUser) => {
        const { id, title } = eachUser;
        return (
          <div key={id}>
            <p>{title}</p>
          </div>
        );
      })}
    </div>
  );
}
