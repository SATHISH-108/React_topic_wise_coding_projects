// // //Example 4 Creating TODOS(NAME, EMAIL, PHONE) and DELETE

import { useReducer } from "react";
const reducer = (state, action) => {
  switch (action.type) {
    case "NAME_INPUT":
      return { ...state, todo: { ...state.todo, name: action.payload } };
    case "EMAIL_INPUT":
      return { ...state, todo: { ...state.todo, email: action.payload } };
    case "PHONE_INPUT":
      return { ...state, todo: { ...state.todo, phone: action.payload } };
    case "TODOS_LIST":
      return { ...state, todos: action.payload };
    //OR
    // case "TODOS_LIST":
    //   const newTodo = {
    //     ...state.todo,
    //     id: new Date().getTime().toString(),
    //   };
    //   return { ...state, todos: [...state.todos, newTodo] };

    case "DELETE_ITEM":
      const newItems = state.todos.filter((item) => item.id !== action.payload);
      return {
        ...state,
        todos: newItems,
        todo: { ...state.todo, name: "", email: "", phone: "" },
      };
    default:
      return state;
  }
};
const initialState = {
  todo: { name: "", email: "", phone: "" },
  todos: [],
};
const UseReducer3TodosDelete = () => {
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

    // dispatch({ type: "TODOS_LIST" });
  };
  return (
    <center>
      <form onSubmit={submitHandler}>
        <div>
          <label>NAME</label>
          <input
            type="text"
            placeholder="ENTER NAME"
            onChange={(e) =>
              dispatch({ type: "NAME_INPUT", payload: e.target.value })
            }
          />
        </div>
        <br />
        <div>
          <label>EMAIL</label>
          <input
            type="email"
            placeholder="ENTER EMAIL"
            onChange={(e) =>
              dispatch({ type: "EMAIL_INPUT", payload: e.target.value })
            }
          />
        </div>
        <br />
        <div>
          <label>PHONE</label>
          <input
            type="number"
            placeholder="ENTER PHONE"
            onChange={(e) =>
              dispatch({ type: "PHONE_INPUT", payload: e.target.value })
            }
          />
        </div>
        <br />
        <input type="submit" value="ADD" />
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
            >
              EDIT
            </button>
          </div>
        );
      })}
    </center>
  );
};
export default UseReducer3TodosDelete;

