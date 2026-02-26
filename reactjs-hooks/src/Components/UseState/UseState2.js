// okate sari 2 increase cheyali or 2 decrese cheyali anna situation lo adhi previous state meedha depend ayyi untadi
// so (prevCount)=>prevCount+1   (prevCount)=>prevCount-1
//setCount(count+1) setCount(count+1) ila two times rasthee it will add only +1
//setCount(count+2) it will adds +2
// setCount((prevCount)=>prevCount+2)// adds +2
//setCount((prevCount)=>prevCount+1) setCount((prevCount)=>prevCount+1) it will adds +2

// import React, { useState } from "react";

// export default function UseState2() {
//   const [count, setCount] = useState(0);
//   return (
//     <center>
//       <button
//         onClick={() => {
//           //   setCount((prevCount) => prevCount + 2); will add's +2
// //or
//           setCount((prevCount) => prevCount + 1);
//   setCount((prevCount) => prevCount + 1); will add's +2
//           // setCount(count+1)
//         }}
//       >
//         +2
//       </button>
//       &nbsp; &nbsp;
//       <h3>Counter : {count}</h3>&nbsp;&nbsp;
//       <button
//         onClick={() => {
//           if (count > 1) {
//             setCount((prevCount) => prevCount - 1);
//             setCount((prevCount) => prevCount - 1); will decrease -2
//           }
//         }}
//       >
//         -2
//       </button>
//     </center>
//   );
// }

// 2)annitini modify cheyatlee annitini copy chesthunnam just spread operator use chesi

// (user loni specific details update chesthee vati varaku update ayyi remaining ravatlee so solution is use spread operator)
// import React, { useState } from "react";

// export default function PracticingUseState() {
//   const [user, setUser] = useState({
//     name: "sathish",
//     age: 24,
//     location: "Hyderabad",
//   });
//   return (
//     <div>
//       <p>{user.name}</p>
//       <p>{user.age}</p>
//       <p>{user.location}</p>
//       <button onClick={() => setUser({ name: "Harish", age: 25 })}>
//         ChangeUser
//       </button>
//     </div>
//   );
// }

// object lo unna okka item ni update chesthee object loni values miss avthay so copy chesukovali anni items ni so spread operator use cheyali

// import React, { useState } from "react";
// export default function UseState2() {
//   const [data, setData] = useState({
//     firstName: "sathish",
//     lastName: "cheguri",
//     age: 24,
// location:"Hyderabad"
//   });
//   return (
//     <center>
//       <p>{data.firstName}</p>
//       <p>{data.lastName}</p>
//       <p>{data.age}</p>
//       <button
//         onClick={() =>
//           setData({ ...data, firstName: "Harish", lastName: "CH" })
//         }
//       >
//         Click
//       </button>
//     </center>
//   );
// }

// 3) array of object & delete Item

// import React, { useState } from "react";

// export default function UseState2() {
//   let initialArray = [
//     {
//       // id: new Date().getTime().toString(),
//       id: 1,
//       firstName: "sathish",
//       lastName: "cheguri",
//       age: 24,
//     },
//     {
//       // id: new Date().getTime().toString(),
//       id: 2,
//       firstName: "Harish",
//       lastName: "CH",
//       age: 22,
//     },
//     {
//       id: 3,
//       firstName: "Tejaswini",
//       lastName: "Kasula",
//       age: 24,
//     },
//     {
//       id: 4,
//       firstName: "Prasad",
//       lastName: "Gudimetla",
//       age: 25,
//     },
//   ];
//   const [data, setData] = useState(initialArray);
//   // console.log(data);
//   const deleteItem = (id) => {
//     console.log(id);
//     let result = data.filter((item) => item.id !== id);
//     console.log(result);
//     setData(result);
//   };
//   return (
//     <center>
//       {data.map((person) => {
//         const { firstName, lastName, age, id } = person;
//         // console.log(person);
//         return (
//           <div key={id}  style={{
//   display: "flex",
//   justifyContent: "space-around",
//   alignItems: "center",
// }}>
//             <p>
//               FirstName : <strong>{firstName}</strong>
//             </p>
//             <p>
//               LastName : <strong>{lastName}</strong>
//             </p>
//             <p>
//               Age : <strong>{age}</strong>
//             </p>
//             <button onClick={() => deleteItem(id)}>Delete item</button>
//           </div>
//         );
//       })}
//     </center>
//   );
// }

// 3) Array of objects and delete

// import React, { useState } from "react";

// export default function UseState2() {
//   const initialArray = [
//     {
//       id: 1,
//       name: "Sathish",
//       age: 24,
//     },
//     {
//       id: 2,
//       name: "Harish",
//       age: 22,
//     },
//     {
//       id: 3,
//       name: "Prasad",
//       age: 26,
//     },
//     {
//       id: 4,
//       name: "Bhaskar",
//       age: 22,
//     },
//   ];
//   const [data, setData] = useState(initialArray);
//   const deleteItem = (id) => {
//     let result = data.filter((item) => item.id !== id);
//     setData(result);
//   };
//   return (
//     <center>
//       {data.map((item) => {
//         const { name, age, id } = item;
//         return (
//           <div key={id}>
//             <p>{name}</p>
//             <p>{age}</p>
//             <button onClick={() => deleteItem(id)}>Delete Item</button>
//           </div>
//         );
//       })}
//     </center>
//   );
// }
