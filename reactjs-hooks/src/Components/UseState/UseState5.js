// import React, { useState } from "react";

// export default function UseState5() {
//   const [todo, setTodo] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [activeTodoId, setActiveTodoId] = useState("");
//   // console.log(todo);
//   const [editTodo, setEditTodo] = useState({
//     isEdit: false,
//     text: "",
//   });
//   const submitHandler = (e) => {
//     e.preventDefault();
//     // console.log(todo);
//     setTodos([
//       ...todos,
//       { id: new Date().getTime().toString(), text: todo, completed: false },
//     ]);
//     setTodo("");
//   };
//   const editItem = (todo) => {
//     // console.log(todo);
//     setTodo(todo.text);
//     setActiveTodoId(todo.id);
//     setEditTodo({ isEdit: true });
//     todos.map((item) => {
//       if (item.id === todo.id) {
//         setEditTodo({
//           isEdit: true,
//           text: item.text,
//         });
//       }
//     });

//     // let editedItem=values.find((item)=>item.id=== id)
//   };
//   const deleteItem = (id) => {
//     let newItems = todos.filter((item) => item.id !== id);
//     setTodos(newItems);
//   };

//   const saveTodo = (id) => {
//     console.log(id);
//     let currentSaveTodo = setTodos.map((todo) => {
//       if (todo.id === id) {
//         // setTodo(currentSaveTodo)
//         console.log(currentSaveTodo);
//         setTodo(todo.text);
//       }
//     });
//   };
//   return (
//     <center>
//       <form onSubmit={submitHandler}>
//         <br />
//         <input
//           type="text"
//           placeholder="Enter Value"
//           value={todo}
//           onChange={(e) => setTodo(e.target.value)}
//         />
//         <br />
//         <br />
//         {editTodo.isEdit ? (
//           <button onClick={() => saveTodo(activeTodoId)}>SAVE</button>
//         ) : (
//           <button type="submit">ADD</button>
//         )}
//       </form>
//       <hr />
//       {todos.length === 0 ? (
//         <h1>There is no items in the list</h1>
//       ) : (
//         todos.map((todo) => {
//           const { id, text, completed } = todo;
//           return (
//             <div key={id}>
//               <p>{text}</p>&nbsp;&nbsp; &nbsp;&nbsp;
//               <button onClick={() => editItem(todo)}>EDIT</button>&nbsp;&nbsp;
//               <button onClick={() => deleteItem(id)}>DELETE</button>
//               &nbsp;&nbsp;
//             </div>
//           );
//         })
//       )}
//     </center>
//   );
// }

//TodoList

import react, { useState } from "react";
function App() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    mobile: "",
    age: "",
  });
  // console.log(user);
  const [users, setUsers] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    setUsers([
      ...users,
      {
        id: users.length,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        age: user.age,
      },
    ]);
    // console.log(users);
  };
  return (
    <center>
      {/* <Message />
      <GrandChild />
      <SubChild /> */}
      <form onSubmit={submitHandler}>
        NAME:{" "}
        <input
          type="text"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
          placeholder="ENTER NAME"
        />
        <br />
        EMAIL:{" "}
        <input
          type="email"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="ENTER EMAIL"
        />
        <br />
        MOBILE:{" "}
        <input
          type="number"
          onChange={(e) => setUser({ ...user, mobile: e.target.value })}
          placeholder="ENTER MOBILE"
        />
        <br />
        AGE :{" "}
        <input
          type="number"
          onChange={(e) => setUser({ ...user, age: e.target.value })}
          placeholder="ENTER AGE"
        />
        <br />
        <input type="submit" />
      </form>
      <hr />
      {users.map((eachUser) => {
        const { id, name, email, age, mobile } = eachUser;
        return (
          <div key={id}>
            <p>{name}</p>
            <p>{email}</p>
            <p>{age}</p>
            <p>{mobile}</p>
            {/* <p>{name}</p> */}
            <hr />
          </div>
        );
      })}
    </center>
  );
}

export default App;
