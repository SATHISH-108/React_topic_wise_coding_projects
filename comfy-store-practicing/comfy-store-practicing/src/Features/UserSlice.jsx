import {createSlice} from "@reduxjs/toolkit";
const themes={
    winter:"winter", 
    dracula:"dracula"
}
const getUserFromLocalStorage=()=>{
    return JSON.parse(localStorage.getItem("user"))
}
const initialState={
    user:getUserFromLocalStorage(),
    theme: themes.winter
}
const user= createSlice({
    name:"user", 
    initialState, 
    reducers:{
        loginUser:(state, action)=>{
            const {jwt, user}= action.payload
            // const {email:test@test.com, username:"demouser"}=user;
            const userDetails= {...user, token:jwt}
            state.user=userDetails;
            localStorage.setItem("user", JSON.stringify(userDetails))
        }, 
        logoutUser:(state)=>{
            state.user=null;
            localStorage.removeItem("user")
        }, 
        toggleTheme:(state)=>{
            state.theme= themes.winter  === state.theme ? themes.dracula : themes.winter
            document.documentElement.setAttribute("data-theme", state.theme)
        }
    }

})

export default user.reducer
export const {loginUser, logoutUser, toggleTheme}= user.actions