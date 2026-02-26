// getting data by using UseEffect hook
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// let url = "https://jsonplaceholder.typicode.com/users";
// export default function Products() {
//   const [users, setUsers] = useState([]);
//   // console.log(users);
//   const getData = async (url) => {
//     try {
//       let response = await fetch(url);
//       let data = await response.json();
//       setUsers(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   useEffect(() => {
//     getData(url);
//   }, []);
//   return (
//     <center>
//       <h4>Products</h4>
//       <hr />
//       {users.map((eachUser) => {
//         const { name, id, username, email } = eachUser;
//         return (
//           <div key={id}>
//             <h5>{name}</h5>
//             <Link to={`/products/:${id}`}>More Info</Link>
//             <br />
//           </div>
//         );
//       })}
//     </center>
//   );
// }

import React from "react";
import data from "../Data/Data";
import { Link } from "react-router-dom";
export default function Products() {
  // console.log(data);
  return (
    <center>
      <h5>Products</h5>
      {data.map((eachProduct) => {
        const { id, name } = eachProduct;
        return (
          <div key={id}>
            <h5>{name}</h5>
            {/* here use /products/productId like {`/products/${id}`}
            dont write like {`/products/:${id}'}  
            dont use : (symbol) 
            you can use : (sybmbol) in app routing only 
            */}
            <Link to={`/products/${id}`}>More Info</Link>
          </div>
        );
      })}
    </center>
  );
}
