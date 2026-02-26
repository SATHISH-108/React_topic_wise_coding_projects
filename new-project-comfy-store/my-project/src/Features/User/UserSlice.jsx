import {createSlice} from "@reduxjs/toolkit";
const themes={
    dracula:"dracula", 
    winter:"winter"
}
const getUserFromLocalStorage=()=>{
    return JSON.parse(localStorage.getItem("user")) 
}
const getThemeFromLocalStorage=()=>{
    // let theme= JSON.parse(localStorage.getItem("theme"))
    let theme= localStorage.getItem("theme")
    document.documentElement.setAttribute("data-theme", theme)
    return theme;
}
const initialState={
    // user: {username:"Passionate_Developer"},
    user:getUserFromLocalStorage() ,
    theme:getThemeFromLocalStorage() || themes.winter
}
const user= createSlice({
    name:"user", 
    initialState, 
    reducers:{
        loginUser:(state, action)=>{
            // const {jwt, user}= action.payload
            // const {email, username}= user;
            const user = {...action.payload.user, token:action.payload.jwt}
            state.user= user
            localStorage.setItem("user", JSON.stringify(user))
        }, 
        logoutUser:(state)=>{
            state.user=null
            localStorage.removeItem("user")
        }, 
        toggleTheme:(state, action)=>{
            state.theme= state.theme=== themes.winter ? themes.dracula : themes.winter
            document.documentElement.setAttribute("data-theme", state.theme)
            // localStorage.setItem("theme", JSON.stringify(state.theme))
            localStorage.setItem("theme", state.theme)
        }
    }
})
// console.log(user)
export default user.reducer
export const {loginUser, logoutUser, toggleTheme}= user.actions