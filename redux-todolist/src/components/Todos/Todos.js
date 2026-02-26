import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { todoHandler, submitHandler } from "../TodosSlice/TodosSlice";
export default function Todos() {
  const dispatch = useDispatch();
  const { todo, todos } = useSelector((state) => state.todos);
  console.log(todos);
  return (
    <center>
      <form onSubmit={(e) => dispatch(submitHandler(e))}>
        <input
          type="text"
          placeholder="ENTER NAME"
          onChange={(e) => dispatch(todoHandler(e.target.value))}
        />
        &nbsp; &nbsp;
        <input type="submit" value="ADD" />
      </form>
      <hr />
      {todos}
    </center>
  );
}
