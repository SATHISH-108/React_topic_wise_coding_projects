//Working EDIT AND DELETE 100% WORKING WITH VALIDATIONS(error message)
import React, { useState } from "react";

const Todolist = () => {
  const [todo, setTodo] = useState({ name: "", note: "" });
  const [todos, setTodos] = useState([]);
  const [edit, setEdit] = useState({ id: "", isEdit: false });
  const [error, setError] = useState({ isError: false, msg: "" });
  const submitHandler = (e) => {
    e.preventDefault();
    if (!todo.name || !todo.note) {
      // return <p>please Enter Name & Email</p>;
      setError({ isError: true, msg: "Please Enter Name & Email" });
    } else {
      setError({ ...edit, isError: false });
      setTodos([
        ...todos,
        {
          id: new Date().getTime().toString(),
          name: todo.name,
          note: todo.note,
        },
      ]);
    }
  };
  const deleteHandler = (id) => {
    const filteredItems = todos.filter((item) => item.id !== id);
    setTodos(filteredItems);
  };
  const editHandler = (id) => {
    const editableItem = todos.find((item) => item.id === id);
    setEdit({ ...edit, id: id, isEdit: true });
    // console.log(editableItem);
    setTodo({
      ...todo,
      id: editableItem.id,
      name: editableItem.name,
      note: editableItem.note,
    });
  };
  const formEditHandler = (e) => {
    e.preventDefault();
    const newTodos = todos.map((item) => {
      if (item.id === edit.id) {
        return {
          id: edit.id,
          name: todo.name,
          note: todo.note,
        };
      }
      return item;
    });
    setTodos(newTodos);
    setEdit({ id: "", isEdit: false });
    setTodo({ id: "", name: "", note: "" });
  };
  return (
    <div>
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
          <label>NOTE</label>&nbsp; &nbsp;
          <textarea
            type="text"
            row="6"
            column="6"
            placeholder="ENTER NOTE"
            value={todo.note}
            onChange={(e) => setTodo({ ...todo, note: e.target.value })}
          ></textarea>
        </div>
        <br />
        {edit.isEdit ? (
          <input type="submit" value="EDIT" onClick={formEditHandler} />
        ) : (
          <input type="submit" value="ADD" />
        )}
        {error.isError && (
          <p style={{ color: "red", fontWeight: "bold" }}>{error.msg}</p>
        )}
      </form>
      <br />
      <hr />
      <hr />
      {todos.map((item) => {
        const { id, name, note } = item;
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
            <p>{note}</p>
            <button onClick={() => deleteHandler(id)}>DELETE</button>
            <button onClick={() => editHandler(id)}>EDIT</button>
          </div>
        );
      })}
    </div>
  );
};

export default Todolist;
