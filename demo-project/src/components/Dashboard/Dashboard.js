import React, { useState } from "react";
import "./Table.css";
import Searchbar from "../Searchbar/Searchbar";
import PaginationFooter from "../PaginationFooter/PaginationFooter";
export default function Dashboard({ user }) {
  const [todo, setTodo] = useState({ id: "", name: "", phone: "", email: "" });
  const [todos, setTodos] = useState([]);
  const [editItem, setEditItem] = useState({ id: "", isEdit: false });
  const submitHandler = (e) => {
    e.preventDefault();
    setTodos([
      ...todos,
      {
        id: new Date().getTime().toString(),
        name: todo.name,
        phone: todo.phone,
        email: todo.email,
      },
    ]);
    console.log(todos);
    setTodo({ id: "", note: "", content: "" });
  };
  const deleteHandler = (id) => {
    let filteredTodos = todos.filter((eachTodo) => eachTodo.id !== id);
    setTodos(filteredTodos);
  };
  const editHandler = (id) => {
    setEditItem({ ...editItem, id: id, isEdit: true });
    let editableTodo = todos.find((eachTodo) => eachTodo.id === id);
    setTodo({
      ...todo,
      id: id,
      name: editableTodo.name,
      phone: editableTodo.phone,
      email: editableTodo.email,
    });
  };
  const formEditHandler = (e) => {
    e.preventDefault();
    let newTodos = todos.map((eachTodo) => {
      if (eachTodo.id === editItem.id) {
        return {
          id: editItem.id,
          name: todo.name,
          phone: todo.phone,
          email: todo.email,
        };
      } else {
        return eachTodo;
      }
    });
    setTodos(newTodos);
    setTodo({ ...todo, name: "", phone: "", email: "" });
    setEditItem({ ...editItem, isEdit: false });
  };

  return (
    <div style={{ textAlign: "center" }}>
      <br />
      <h3>
        Welcome back to <span style={{ color: "green" }}>{user.name}</span>
      </h3>
      <form onSubmit={submitHandler}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <label>NAME</label> &nbsp;&nbsp;
          <input
            type="text"
            placeholder="ENTER NAME"
            onChange={(e) => setTodo({ ...todo, name: e.target.value })}
            value={todo.name}
          />
        </div>
        <br />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <label>PHONE NUMBER</label>&nbsp;&nbsp;
          <input
            type="number"
            placeholder="ENTER NUMBER"
            onChange={(e) => setTodo({ ...todo, phone: e.target.value })}
            value={todo.phone}
          />
        </div>
        <br />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <label>EMAIL</label>&nbsp; &nbsp;
          <input
            type="email"
            placeholder="ENTER EMAIL"
            onChange={(e) => setTodo({ ...todo, email: e.target.value })}
            value={todo.email}
          ></input>
        </div>

        {editItem.isEdit ? (
          <input
            type="submit"
            value="UPDATE"
            onClick={formEditHandler}
            style={{
              backgroundColor: "black",
              color: "white",
              borderRadius: "10px",
              padding: "8px",
              width: "80px",
              marginTop: "8px",
            }}
          />
        ) : (
          <input
            type="submit"
            value="ADD"
            style={{
              backgroundColor: "black",
              color: "white",
              borderRadius: "10px",
              padding: "8px",
              width: "80px",
              marginTop: "5px",
            }}
          />
        )}
      </form>
      <hr />
      <hr />
      <Searchbar />
      {todos.length <= 0 ? (
        <h4 style={{ color: "red" }}>There is no list in the Table.</h4>
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <table>
            <thead>
              <th>Name</th>
              <th>phone</th>
              <th>Email</th>
              <th>Delete </th>
              <th>Edit</th>
            </thead>
            {todos.map((eachTodo) => (
              <tr>
                <td>{eachTodo.name}</td>
                <td>{eachTodo.phone}</td>
                <td>{eachTodo.email}</td>
                <td>
                  <button
                    onClick={() => deleteHandler(eachTodo.id)}
                    style={{
                      background: "red",
                      color: "white",
                      padding: "5px",
                      borderRadius: "5px",
                      borderColor: "transparent",
                    }}
                  >
                    DELETE
                  </button>
                </td>
                <td>
                  <button
                    onClick={() => editHandler(eachTodo.id)}
                    style={{
                      background: "green",
                      color: "white",
                      padding: "5px",
                      borderRadius: "5px",
                      borderColor: "transparent",
                    }}
                  >
                    EDIT
                  </button>
                </td>
              </tr>
            ))}
          </table>
        </div>
      )}
      <PaginationFooter />
    </div>
  );
}
