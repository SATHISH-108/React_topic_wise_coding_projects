import {FormInput} from "../components/index"
import {Form, Link, redirect, useNavigate} from "react-router-dom"
import { customFetch } from "../utili"
import {toast} from "react-toastify"
import { loginUser } from "../Features/User/UserSlice"
import { useDispatch } from "react-redux"


export const action=(store)=>async({request})=>{
    const formData= await request.formData()
    const data= Object.fromEntries(formData)
    // console.log(data)//const {identifier, password}
    // console.log( store.getState().user)
    try{
      let response = await customFetch.post("/auth/local", data)
      // console.log(response.data)
      store.dispatch(loginUser(response.data))
      toast.success("successfully logged in")
      return redirect("/")
    }
    catch(error){
      console.log(error)
      let errorMessage= error.response.data.error.message || "Please double check your credientials"
      toast.error(errorMessage)
    }
}
const Login = () => {
  const navigate= useNavigate()
  const dispatch= useDispatch()
  const handleLoginAsGuestUser=async()=>{
    try{
     let response = await customFetch.post("/auth/local", {identifier:"test@test.com", password:"secret"})
    //  console.log(response.data)
     dispatch(loginUser(response.data))
     toast.success("Logged as guest user")
     navigate("/")
    }
    catch(error){
      console.log(error)
      toast.error("guest user login error. please try again")
    }
  }
    return (
        <div className="flex flex-col items-center justify-center grid  gap-2 mt-24">
            <h1>Login</h1>
            <Form method="POST" >
                <FormInput type="email" name="identifier" label="Email" placeholder="Enter Email" size="input input-md w-72"/>
                <FormInput type="password" name="password" label="Password" placeholder="Enter Password" size="input input-md w-72"/>
               <div>
               <button type="submit" className="btn btn-primary">Login</button>
               <button type="button" className="btn btn-primary" onClick={handleLoginAsGuestUser}>Guest User</button>
               </div>
            </Form>
        </div>
    )
}
export default Login;