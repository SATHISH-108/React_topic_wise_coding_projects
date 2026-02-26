//Example 2  Create Todo (Name) and Delete

import React, { useReducer } from "react";

const reducer = (state, action) => {
  // if (action.type === "TODO") {
  //   return { ...state, todo: action.payload };
  // }
  // if (action.type === "TODOS") {
  //   return { ...state, todos: action.payload };
  // }
  // if (action.type === "DELETE_ITEM") {
  //   const newItems = state.todos.filter((item) => item.id !== action.payload);
  //   return { ...state, todos: newItems };
  // }
  // if (action.type === "EDIT_ITEM") {
  //   return state;
  // }
  // return state;

  switch (action.type) {
    case "TODO":
      return { ...state, todo: action.payload };
    case "TODOS":
      return { ...state, todos: action.payload };
    case "DELETE_ITEM":
      const newItems = state.todos.filter((item) => item.id !== action.payload);
      return { ...state, todos: newItems };
    case "EDIT_ITEM":
      return state;
    default:
      return state;
  }
};
const initialState = {
  todo: "",
  todos: [],
};
const UseReducer2 = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch({
      type: "TODOS",
      payload: [
        ...state.todos,
        { id: new Date().getTime().toString(), todo: state.todo },
      ],
    });
  };
  const editHandler = (id) => {
    dispatch({ type: "EDIT_ITEM", payload: id });
  };
  return (
    <center>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="ENTER TODO"
          onChange={(e) => dispatch({ type: "TODO", payload: e.target.value })}
        />
        &nbsp; &nbsp; &nbsp;&nbsp;
        <input type="submit" value="ADD" />
      </form>
      <hr />
      <hr />
      {state.todos.map((item) => {
        const { id, todo } = item;
        return (
          <div
            key={id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
            }}
          >
            <p>{todo}</p>
            <button
              onClick={() => dispatch({ type: "DELETE_ITEM", payload: id })}
            >
              DELETE
            </button>
            <button onClick={() => editHandler(id)}>EDIT</button>
          </div>
        );
      })}
    </center>
  );
};

export default UseReducer2;
