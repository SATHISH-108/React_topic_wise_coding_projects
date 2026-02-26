import React, { useState } from "react";

const UseStateTodosDeleteEdit = () => {
  const [todo, setTodo] = useState({ name: "", email: "", phone: "" });
  const [todos, setTodos] = useState([]);
  const [edit, setEdit] = useState({ id: "", isEdit: false });
  const editSubmitHandler = (e) => {
    e.preventDefault();
    console.log("trigger");
    let newItems = todos.map((item) => {
      if (item.id === edit.id) {
        return {
          ...todos,
          id: edit.id,
          //OR
          // id: todo.id,
          name: todo.name,
          email: todo.email,
          phone: todo.phone,
        };
      }
      //OR
      // if (item.id === edit.id) {
      //   return {
      //     // id: todo.id,
      //     //OR
      //     id: edit.id,
      //     name: todo.name,
      //     email: todo.email,
      //     phone: todo.phone,
      //   };
      // }
      return item; 
    });
    // console.log(newItems);
    setTodos(newItems);
    setTodo({ ...todo, name: "", email: "", phone: "" });
    setEdit({ ...edit, isEdit: false, id: "" });
  };
  const deleteHandler = (id) => {
    const filteredItems = todos.filter((item) => item.id !== id);
    setTodos(filteredItems);
  };
  const editHandler = (id) => {
    setEdit({ ...edit, isEdit: true, id: id });
    const editableTodo = todos.find((item) => item.id === id);
    setTodo({
      ...todo,
      id: editableTodo.id,
      //OR
      // id: id,
      name: editableTodo.name,
      email: editableTodo.email,
      phone: editableTodo.phone,
    });
  };
  const submitHandler = (e) => {
    e.preventDefault();
    if (!todo.name && !todo.email && !todo.phone) {
      return alert("Please Enter Name & Email & Phone");
    } else if (!todo.name) {
      return alert("Please Enter NAME");
    } else if (!todo.email) {
      return alert("Please Enter EMAIL");
    } else if (!todo.phone) {
      return alert("Please Enter PHONE");
    } else {
      setTodos([
        ...todos,
        {
          id: new Date().getTime().toString(),
          name: todo.name,
          email: todo.email,
          phone: todo.phone,
        },
      ]);
      setTodo({ name: "", email: "", phone: "" });
    }
  };
  return (
    <center>
      <form onSubmit={submitHandler}>
        <div>
          <label>NAME</label>&nbsp; &nbsp;
          <input
            type="text"
            placeholder="ENTER NAME"
            value={todo.name}
            onChange={(e) => setTodo({ ...todo, name: e.target.value })}
          />
        </div>
        <br />
        <div>
          <label>EMAIL</label>&nbsp; &nbsp;
          <input
            type="email"
            placeholder="ENTER EMAIL"
            value={todo.email}
            onChange={(e) => setTodo({ ...todo, email: e.target.value })}
          />
        </div>
        <br />
        <div>
          <label>PHONE</label>&nbsp; &nbsp;
          <input
            type="number"
            placeholder="ENTER PHONE"
            value={todo.phone}
            onChange={(e) => setTodo({ ...todo, phone: e.target.value })}
          />
        </div>
        <br />
        {edit.isEdit ? (
          <input type="submit" value="EDIT" onClick={editSubmitHandler} />
        ) : (
          <input type="submit" value="ADD" />
        )}
      </form>
      <hr />
      <hr />
      {todos.map((item) => {
        const { id, name, email, phone } = item;
        return (
          <div
            key={id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
            }}
          >
            <p>{name}</p>
            <p>{email}</p>
            <p>{phone}</p>
            <button onClick={() => deleteHandler(id)}>DELETE</button>
            <button onClick={() => editHandler(id)}>EDIT</button>
          </div>
        );
      })}
    </center>
  );
};

export default UseStateTodosDeleteEdit;
