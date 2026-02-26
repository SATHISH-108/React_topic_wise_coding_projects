//It is working 100%
import React, { useState } from "react";

export default function NoteContent() {
  const [todo, setTodo] = useState({ id: "", note: "", content: "" });
  const [todos, setTodos] = useState([]);
  const [editItem, setEditItem] = useState({ id: "", isEdit: false });
  const submitHandler = (e) => {
    e.preventDefault();
    setTodos([
      ...todos,
      {
        id: new Date().getTime().toString(),
        note: todo.note,
        content: todo.content,
      },
    ]);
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
      // id: id,
      //OR
      id: editableTodo.id,
      note: editableTodo.note,
      content: editableTodo.content,
    });
  };
  const formEditHandler = (e) => {
    e.preventDefault();
    // console.log("trigger");
    // console.log("previous todos : ", todos);
    let newTodos = todos.map((eachTodo) => {
      if (eachTodo.id === editItem.id) {
        return {
          // id: editItem.id,
          //OR
          id: todo.id,
          note: todo.note,
          content: todo.content,
        };
        //OR
        // return {
        //   ...todos,
        //   id: editItem.id,
        //   name: todo.name,
        //   content: todo.content,
        // };
      } else {
        return eachTodo;
      }
    });
    // console.log("currentTodos : ", newTodos);
    setTodos(newTodos);
    setTodo({ ...todo, note: "", content: "" });
    setEditItem({ ...editItem, isEdit: false });
  };

  return (
    <center>
      NoteContent
      <hr />
      <hr />
      <form onSubmit={submitHandler}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <label>NOTE</label>
          <input
            type="text"
            placeholder="ENTER NOTE"
            onChange={(e) => setTodo({ ...todo, note: e.target.value })}
            value={todo.note}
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
          <label>CONTENT</label>
          <textarea
            type="text"
            placeholder="ENTER CONTENT"
            rows="4"
            columns="4"
            onChange={(e) => setTodo({ ...todo, content: e.target.value })}
            value={todo.content}
          ></textarea>
        </div>
        {editItem.isEdit ? (
          <input type="submit" value="EDIT" onClick={formEditHandler} />
        ) : (
          <input type="submit" value="ADD" />
        )}
      </form>
      <hr />
      <hr />
      {todos.length <= 0 ? (
        <h4 style={{ color: "red" }}>There is no Todos in the Todo's List.</h4>
      ) : (
        todos.map((eachTodo) => {
          const { id, content, note } = eachTodo;
          return (
            <div
              key={id}
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <p>{note}</p>
              <p>{content}</p>
              <button onClick={() => deleteHandler(id)}>DELETE</button>
              <button onClick={() => editHandler(id)}>EDIT</button>
            </div>
          );
        })
      )}
    </center>
  );
}
