import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
const themes = {
  winter: "winter",
  dracula: "dracula",
};

const getUserFromLocalStorage=()=>{
  return JSON.parse(localStorage.getItem("user")) || null
}

const getThemeFromLocalStorage=()=>{
  const theme=  localStorage.getItem("theme") || themes.winter
  document.documentElement.setAttribute("data-theme", theme);
  return theme
}
const initialState = {
  // user: { username: "coding addict" },
  user:getUserFromLocalStorage(),
  // theme:themes.dracula;
  theme: getThemeFromLocalStorage() || themes.winter
};
const user = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginUser: (state, action) => {
      // const {jwt, user}=action.payload
      const user= {...action.payload.user, token:action.payload.jwt}
      state.user= user // here state is initialState loni user = user  here user you get from login page ===> const user= {...action.payload.user, token:action.payload.jwt}
      localStorage.setItem("user", JSON.stringify(user))
      // console.log(state.user)
    },
    logoutUser: (state) => {
        state.user=null;
      localStorage.removeItem("user");
      toast.success("Logged out successfully");
    },
    toggleTheme:(state)=>{
      console.log(state.theme)
      state.theme= state.theme === themes.dracula ? themes.winter : themes.dracula;
      document.documentElement.setAttribute("data-theme", state.theme);
      localStorage.setItem("theme", state.theme)
    }
  },
});
// export default user;
export default user.reducer;
export const { loginUser, logoutUser, toggleTheme } = user.actions;
// console.log(user)