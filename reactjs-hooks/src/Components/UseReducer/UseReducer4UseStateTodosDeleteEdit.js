//Some bugs are there need to work on it.
import React, { useReducer, useState } from "react";
const reducer = (state, action) => {
  console.log(action);
  switch (action.type) {
    case "NAME_INPUT":
      return { ...state, todo: { ...state.todo, name: action.payload } };
    case "EMAIL_INPUT":
      return { ...state, todo: { ...state.todo, email: action.payload } };
    case "NUMBER_INPUT":
      return { ...state, todo: { ...state.todo, phone: action.payload } };
    case "TODOS_LIST":
      console.log("TODOS");
      return { ...state, todos: action.payload };
    case "DELETE_ITEM":
      let newItems = state.todos.filter((item) => item.id !== action.payload);
      return { ...state, todos: newItems };

    default:
      return state;
  }
};
const initialState = {
  todo: { name: "", email: "", phone: "" },
  todos: [],
};
const UseReducer4 = () => {
  const [todo, setTodo] = useState({ name: "", email: "", phone: "" });
  const [state, dispatch] = useReducer(reducer, initialState);
  console.log(state);
  const submitHandler = (e) => {
    e.preventDefault();
    dispatch({
      type: "TODOS_LIST",
      payload: [
        ...state.todos,
        {
          id: new Date().getTime().toString(),
          name: state.todo.name,
          email: state.todo.email,
          phone: state.todo.mobile,
        },
      ],
    });
  };
  const deleteHandler = (id) => {
    dispatch({ type: "DELETE_ITEM", payload: id });
  };
  return (
    <center>
      <form onSubmit={submitHandler}>
        <div>
          <label>NAME</label>&nbsp; &nbsp; &nbsp; &nbsp;
          <input
            type="text"
            placeholder="ENTER NAME"
            // onChange={(e) =>
            //   dispatch({ type: "NAME_INPUT", payload: e.target.value })
            // }
            onChange={(e) => setTodo({ ...todo, name: e.target.value })}
          />
        </div>
        <br />
        <div>
          <label>EMAIL</label> &nbsp; &nbsp; &nbsp; &nbsp;
          <input
            type="email"
            placeholder="ENTER EMAIL"
            // onChange={(e) =>
            //   dispatch({ type: "EMAIL_INPUT", payload: e.target.value })
            // }
            onChange={(e) => setTodo({ ...todo, email: e.target.value })}
          />
        </div>
        <br />
        <div>
          <label>PHONE</label>&nbsp; &nbsp; &nbsp; &nbsp;
          <input
            type="number"
            placeholder="ENTER PHONE"
            // onChange={(e) =>
            //   dispatch({ type: "NUMBER_INPUT", payload: e.target.value })
            // }
            onChange={(e) => setTodo({ ...todo, phone: e.target.value })}
          />
        </div>
        <br />
        <input type="submit" value="ADD" />
      </form>
      <hr />
      <hr />
      {state.todos.map((item) => {
        const { id, name, email, mobile } = item;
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
            <p>{mobile}</p>
            <button onClick={() => deleteHandler(id)}>DELETE</button>
            {/* don't write dispatch directly here won't be work  */}
            {/* <button onClick={dispatch({ type: "DELETE_ITEM", payload: id })}>
              DELETE
            </button> */}
          </div>
        );
      })}
    </center>
  );
};

export default UseReducer4;
