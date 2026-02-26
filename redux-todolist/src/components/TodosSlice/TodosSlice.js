import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  todo: "",
  todos: [],
};
export const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    todoHandler: (state, action) => {
      return { ...state, todo: action.payload };
    },
    submitHandler: (state, action) => {
      action.payload.preventDefault();
      return {
        ...state,
        toodos: [...state.todos, { id: state.todos.length, todo: state.todo }],
      };
    },
    // return { ...state, todos: [...state.todo] };
  },
});
export default todosSlice.reducer;
export const { todoHandler, submitHandler } = todosSlice.actions;
console.log(todosSlice);
