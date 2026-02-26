//Need to work on EDIT function  Edit Function is pending.

import React, { useReducer } from "react";
const reducer = (state, action) => {
  switch (action.type) {
    case "NAME_INPUT":
      return { ...state, todo: { ...state.todo, name: action.payload } };
    case "EMAIL_INPUT":
      return { ...state, todo: { ...state.todo, email: action.payload } };
    case "PHONE_INPUT":
      return { ...state, todo: { ...state.todo, phone: action.payload } };
    case "TODOS_LIST":
      return {
        ...state,
        todos: action.payload,
        todo: { ...state.todo, name: "", email: "", phone: "" },
      };
    case "DELETE_ITEM":
      const filteredItems = state.todos.filter(
        (item) => item.id !== action.payload
      );
      return { ...state, todos: filteredItems };
    case "EDIT_ITEM":
      const editableItem = state.todos.find(
        (item) => item.id === action.payload
      );
      // console.log(editableItem);
      return {
        ...state,
        edit: { ...state.edit, id: editableItem.id, isEdit: true },
        todo: {
          ...state.todo,
          // id: action.payload,
          //OR
          id: editableItem.id,
          name: editableItem.name,
          email: editableItem.email,
          phone: editableItem.phone,
        },
      };
    case "UPDATE_ITEM":
      return {
        ...state,
        todos: state.todos.map((item) =>
          item.id === state.edit.id ? state.todo : item
        ),
      };

    default:
      return state;
  }
};
const initialState = {
  todo: { name: "", email: "", phone: "" },
  todos: [],
  edit: { id: "", isEdit: false },
};
const UseReducer7TodosDeleteEdit = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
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
          phone: state.todo.phone,
        },
      ],
    });
  };
  // const editHandler = (id) => {
  //   dispatch({ type: "EDIT_ITEM", payload: id });
  // };
  // const updateHandler = () => {
  //   dispatch({ type: "UPDATE_ITEM" });
  // };
  return (
    <center>
      <form onSubmit={submitHandler}>
        <div>
          <label>NAME</label>&nbsp; &nbsp;
          <input
            type="text"
            placeholder="ENTER NAME"
            value={state.todo.name}
            onChange={(e) =>
              dispatch({ type: "NAME_INPUT", payload: e.target.value })
            }
          />
        </div>
        <br />
        <div>
          <label>EMAIL</label>&nbsp; &nbsp;
          <input
            type="email"
            placeholder="ENTER EMAIL"
            value={state.todo.email}
            onChange={(e) =>
              dispatch({ type: "EMAIL_INPUT", payload: e.target.value })
            }
          />
        </div>
        <br />
        <div>
          <label>PHONE</label>&nbsp; &nbsp;
          <input
            type="text"
            placeholder="ENTER PHONE"
            value={state.todo.phone}
            onChange={(e) =>
              dispatch({ type: "PHONE_INPUT", payload: e.target.value })
            }
          />
        </div>
        <br />
        {state.edit.isEdit ? (
          <input
            type="submit"
            value="EDIT"
            onClick={() => dispatch({ type: "UPDATE_ITEM" })}
            // onClick={updateHandler}
          />
        ) : (
          <input type="submit" value="ADD" />
        )}
      </form>
      <hr />
      <hr />
      {state.todos.map((item) => {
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
            <button
              onClick={() => dispatch({ type: "DELETE_ITEM", payload: id })}
            >
              DELETE
            </button>
            <button
              onClick={() => dispatch({ type: "EDIT_ITEM", payload: id })}
              // onClick={() => editHandler(id)}
            >
              EDIT
            </button>
          </div>
        );
      })}
    </center>
  );
};

export default UseReducer7TodosDeleteEdit;
