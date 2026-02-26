// import React, { useState } from "react";

// export default function UseState4() {
//   const [firstName, setFirstName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [users, setUsers] = useState([]);
// //   console.log(users);
//   const changeHandler = (name, value) => {
//     if (name === "firstName") {
//       setFirstName(value);
//     } else if (name === "email") {
//       setEmail(value);
//     } else if (name === "password") {
//       setPassword(value);
//     }
//   };
//   const submitHandler = (e) => {
//     e.preventDefault();
//     let userObject = {
//       firstName: firstName,
//       email: email,
//       password: password,
//     };
//     // console.log(userObject);
//     setUsers(userObject);
//     console.log(users)
//   };
//   return (
//     <center>
//       <form onSubmit={submitHandler}>
//         <div>
//           <input
//             type="text"
//             placeholder="ENTER NAME"
//             autoComplete="off"
//             name="firstName"
//             value={firstName}
//             // onChange={(e) => setFirstName(e.target.value)}
//             onChange={(e) => changeHandler(e.target.name, e.target.value)}
//           />
//         </div>
//         <br />
//         <div>
//           <input
//             type="email"
//             placeholder="ENTER EMAIL"
//             autoComplete="off"
//             name="email"
//             value={email}
//             // onChange={(e) => setEmail(e.target.value)}
//             onChange={(e) => changeHandler(e.target.name, e.target.value)}
//           />
//         </div>
//         <br />
//         <div>
//           <input
//             type="password"
//             placeholder="ENTER PASSWORD"
//             autoComplete="off"
//             name="password"
//             value={password}
//             // onChange={(e) => setPassword(e.target.value)}
//             onChange={(e) => changeHandler(e.target.name, e.target.value)}
//           />
//         </div>
//         <br />
//         <button type="submit">SUBMIT</button>
//       </form>
//     </center>
//   );
// }
 






// my code

import React, { useState } from "react";

export default function UseState4() {
  const [data, setData] = useState({
    firstName: "",
    email: "",
    password: "",
  });
  const [users, setUsers] = useState([]);
  //   console.log(data);
  const submitHandler = (e) => {
    e.preventDefault();
    setUsers([
      ...users,
      {
        id: users.length,
        firstName: data.firstName,
        email: data.email,
        password: data.password,
      },
    ]);
    console.log(users);
  };

  const changeHandler = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setData({ ...data, [name]: value });
  };

  return (
    <center>
      <h1>RegisterPage</h1>
      <form onSubmit={submitHandler}>
        <label htmlFor="firstName">NAME</label>&nbsp;&nbsp;
        <input
          type="text"
          id="firstName"
          name="firstName"
          autoComplete="off"
          placeholder="ENTER NAME"
          //   onChange={(e) => setData({ firstName: e.target.value })}
          onChange={changeHandler}
        />
        <br />
        <label htmlFor="email">EMAIL</label>&nbsp;&nbsp;
        <input
          type="text"
          id="email"
          name="email"
          autoComplete="off"
          placeholder="ENTER EMAIL"
          //   onChange={(e) => setData({ email: e.target.value })}
          onChange={changeHandler}
        />
        <br />
        <label htmlFor="password">PASSWORD</label>&nbsp;&nbsp;
        <input
          type="password"
          id="password"
          name="password"
          autoComplete="off"
          placeholder="ENTER PASSWORD"
          //   onChange={(e) => setData({ password: e.target.value })}
          onChange={changeHandler}
        />
        <br />
        <input type="submit" value="SUBMIT" />
      </form>
    </center>
  );
}







//My code extra added

// const onClickButton=()=>{
// }
  //  {/* <button onClick={onClickButton}>Click</button> */}
  //     {/* or */}
  //     // <button onClick={() => onClickButton()}>Click</button>





// import React, { useState } from "react";

// export default function PracticingUseState() {
//   const [user, setUser] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//   });
//   const [users, setUsers] = useState([]);

//   const submitHandler = (e) => {
//     e.preventDefault();
//     setUsers([
//       ...users,
//       {
//         id: users.length,
//         name: user.name,
//         email: user.email,
//         password: user.password,
//         phone: user.phone,
//       },
//     ]);
//     console.log(users);
//   };

//   const onClick = () => {
//     console.log("click");
//   };
//   const deleteItem = (id) => {
//     let result = users.map((eachItem) => eachItem.id !== id);
//     setUsers(result);
//   };
//   return (
//     <div>
//       <form onSubmit={submitHandler}>
//         {/* <form onSubmit={() => submitHandler()}> */}
//         <label>
//           <strong>NAME</strong>
//         </label>
//         &nbsp; &nbsp;
//         <input
//           type="text"
//           placeholder="ENTER NAME"
//           onChange={(e) => setUser({ ...user, name: e.target.value })}
//         />
//         <br />
//         <label>
//           <strong>EMAIL</strong>
//         </label>
//         &nbsp; &nbsp;
//         <input
//           type="email"
//           placeholder="ENTER EMAIL"
//           onChange={(e) => setUser({ ...user, email: e.target.value })}
//         />
//         <br />
//         <label>
//           <strong>PASSWORD</strong>
//         </label>
//         &nbsp; &nbsp;
//         <input
//           type="password"
//           placeholder="ENTER PASSWORD"
//           onChange={(e) => setUser({ ...user, password: e.target.value })}
//         />
//         <br />
//         <label>
//           <strong>PHONE</strong>
//         </label>
//         &nbsp; &nbsp;
//         <input
//           type="number"
//           placeholder="ENTER PHONE"
//           onChange={(e) => setUser({ ...user, phone: e.target.value })}
//         />
//         <br />
//         <input type="submit" />
//       </form>
//       {/* <button onClick={onClick}>Click</button> */}
//       {/* or */}
//       <button onClick={() => onClick()}>Click</button>
//       <hr />
//       <hr />
//       {users.map((eachUser) => {
//         const { id, name, email, password, phone } = eachUser;
//         return (
//           <div
//             key={id}
//             style={{
//               diaplay: "flex",
//               justifyContinent: "center",
//               alignItems: "center",
//             }}
//           >
//             <p>{name}</p>
//             <p>{email}</p>
//             <p>{password}</p>
//             <p>{phone}</p>
//             {/* <button onClick={() => deleteItem(id)}>Delete</button> */}
//           </div>
//         );
//       })}
//     </div>
//   );
// }
