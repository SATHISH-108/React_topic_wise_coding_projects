import React, { useState } from "react";

const Form = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const deleteItem = (id) => {
    const filteredItems = todos.filter((item) => item.id !== id);
    setTodos(filteredItems);
  };
  const submitHandler = (e) => {
    e.preventDefault();
    setTodos([...todos, { id: new Date().getTime().toString(), todo: todo }]);
  };
  return (
    <div>
      <h1>Task Bud</h1>
      <form onSubmit={submitHandler}>
        <div>
          <input
            type="text"
            placeholder="ENTER TODO"
            onChange={(e) => {
              setTodo(e.target.value);
            }}
          />
          <input type="submit" value="Add Task" />
        </div>
      </form>
      <hr />
      <hr />
      {todos.map((item) => {
        const { todo, id } = item;
        return (
          <div
            key={id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            <p>{todo}</p>
            <button onClick={() => deleteItem(id)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
};

export default Form;
