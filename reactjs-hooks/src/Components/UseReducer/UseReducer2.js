//MY CODE for UsersList (API FETCH) EDIT & DELETE By using useReducer hook (WORKING)

import React, { useReducer, useEffect, useState } from "react";
const reducer = (state, action) => {
  if (action.type === "USER_DATA") {
    return { ...state, usersList: action.payload };
  }
  if (action.type === "LOADING") {
    return { ...state, isLoading: action.payload };
  }
  if (action.type === "DELETE_ITEM") {
    let newUsers = state.usersList.filter(
      (eachUser) => eachUser.id !== action.payload
    );
    return { ...state, usersList: newUsers };
  }
  if (action.type === "EDIT_ITEM") {
    return { ...state, isEditing: action.payload };
  }
  if (action.type === "UPDATE_DATA") {
    let newUsers = state.usersList.map((eachUser) => {
      if (eachUser.id === action.payload.id) {
        return {
          id: action.payload.id,
          name: action.payload.name,
          email: action.payload.email,
        };
      }
      return eachUser;
    });
    // console.log(newUsers);
    return { ...state, usersList: newUsers };
  }
  return state;
};
const initialState = {
  usersList: [],
  isLoading: false,
  error: { isError: false, msg: "" },
  isEditing: { id: "", status: false, name: "", email: "" },
};
let url = "https://jsonplaceholder.typicode.com/users";

const Display = () => {
  const getUsersData = async (url) => {
    dispatch({ type: "LOADING", payload: true });
    dispatch({ type: "ERROR", pay: { isError: false, msg: "" } });
    try {
      let response = await fetch(url);
      let data = await response.json();
      // console.log(data);
      dispatch({ type: "LOADING", payload: false });
      dispatch({ type: "USER_DATA", payload: data });
      dispatch({ type: "ERROR", pay: { isError: false, msg: "" } });
    } catch (error) {
      console.log(error);
      dispatch({ type: "LOADING", payload: false });
      dispatch({
        type: "ERROR",
        payload: { isError: true, msg: "" },
      });
    }
  };
  useEffect(() => {
    getUsersData(url);
  }, []);
  const [state, dispatch] = useReducer(reducer, initialState);
  console.log(state.error.msg);
  const deleteHandler = (id) => {
    // console.log("delete");
    dispatch({ type: "DELETE_ITEM", payload: id });
  };
  const editHandler = (id, name, email) => {
    console.log("edit");
    dispatch({
      type: "EDIT_ITEM",
      payload: { id: id, name: name, email: email, status: true },
    });
  };
  const updateHandler = (id, name, email) => {
    dispatch({
      type: "UPDATE_DATA",
      payload: { id: id, name: name, email: email },
    });
    dispatch({
      type: "EDIT_ITEM",
      payload: { id: "", name: "", email: "", status: false },
    });
  };
  if (state.isLoading) {
    return (
      <div>
        <h1>LOADING ...</h1>
      </div>
    );
  }
  return (
    <div>
      <h4>Users Length : {state.usersList.length}</h4>
      {state.isEditing.status && (
        <FormEditContainer
          id={state.isEditing.id}
          comingName={state.isEditing.name}
          comingEmail={state.isEditing.email}
          updateHandler={updateHandler}
        />
      )}
      <hr />
      <hr />
      {state.usersList.map((eachUser) => {
        const { id, name, email } = eachUser;
        return (
          <div
            key={id}
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <p>{name}</p>
            <p>{email}</p>
            <button onClick={() => deleteHandler(id)}>DELETE</button>
            <button onClick={() => editHandler(id, name, email)}>EDIT</button>
          </div>
        );
      })}
    </div>
  );
};
const FormEditContainer = ({ id, comingName, comingEmail, updateHandler }) => {
  const [name, setName] = useState(comingName || "");
  const [email, setEmail] = useState(comingEmail || "");
  return (
    <div>
      <form>
        <input
          type="text"
          placeholder="ENTER NAME"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        &nbsp; &nbsp;
        <input
          type="email"
          placeholder="ENTER EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        &nbsp; &nbsp;
        <input
          type="submit"
          value="ADD DATA"
          onClick={() => updateHandler(id, name, email)}
        />
      </form>
    </div>
  );
};

export default Display;
