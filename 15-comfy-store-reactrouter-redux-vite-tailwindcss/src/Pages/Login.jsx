import { Form, Link, redirect , useNavigate} from "react-router-dom";
import { FormInput, SubmitBtn } from "../components/index"
import { useDispatch } from "react-redux";
import { customFetch } from "../utils/index";
import {toast} from "react-toastify"
import { loginUser } from "../features/user/userSlice";

// export const action = (store)=> async (argument)=>{
//   const {request}= argument;
//or
export const action = (store)=> async ({request})=>{
  let formData= await request.formData()
  let data= Object.fromEntries(formData)
  // console.log(data) //{identifier: 'sathishfrontend@gmail.com', password: 'Sathishfrontend@'}

  // console.log(store) in the store we have dispatch function.
  // const dispatch= useDispatch() it's wont work here in child component
  try{
    let response= await customFetch.post('/auth/local', data)
    store.dispatch(loginUser(response.data))
    // console.log(response) //{data : jwt: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NjY4MCwiaWF0IjoxNzM1ODQ0MzIzLCJleHAiOjE3Mzg0MzYzMjN9.mSofj-NfnEFd9dzrsqA5XL76fn1AfCk7N-z7bJVAZ1U", 
    // user: {id: 6680, username: 'Sathish_frontend', email: 'sathishfrontend@gmail.com', provider: 'local', confirmed: true, …}
    //here it returns the jwt token and user details like {id, username, email, provider, confirmed}
    toast.success("logged in successfully")
    return redirect("/")
  }
  catch(error){
    console.log(error)
    let errorMessage= error.response.data.error.message || "Please double check your credientials"
    toast.error(errorMessage)
    return null
  }
}
const Login = () => {
  const dispatch= useDispatch()
  const navigate= useNavigate()

  const loginAsGuestUser=async ()=>{
    try{
      const response= await customFetch.post("/auth/local", {identifier:"test@test.com", password:"secret"})
      // console.log(response)
      console.log(response.data) //jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwia…3OTF9.UrbLkgFvrS_GNfzBzi1OlRhXF2WBeH4gTH-KSP_zbZI', 
      // user: {id: 4, username: 'demo user', email: 'test@test.com', provider: 'local', confirmed: true, …}}}
      //here you can get jwt, user details like {id, uername:"demo", email:test@test.com, ...}
      dispatch(loginUser(response.data))
      toast.success("welcome guest user")
      navigate("/")
    }
    catch(error){
      // console.log(error)
      toast.error("guest user login error. please try again")
    }
  }
  return (
    <section className="h-screen grid place-items-center">
      <Form
        method="POST"
        className="card w-96 bg-base-200 p-8 shadow-lg flex flex-col gap-y-4"
      >
        <h4 className="capitalize text-3xl font-bold text-center">Login</h4>
        <FormInput
          type="email"
          name="identifier"
          label="email"
        />
        <FormInput
          type="password"
          name="password"
          label="password"
        />
        <div className="mt-4">
          <SubmitBtn text="login" />
        </div>
        <button type="button" className="btn btn-secondary btn-block mt-3 capitalize"
        onClick={loginAsGuestUser}>
          guest user
        </button>
        <p className="text-center">
          Not a member yet?{" "}
          <Link
            to="/register"
            className="ml-2 link-primary capitalize link link-hover"
          >
            register
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Login;
