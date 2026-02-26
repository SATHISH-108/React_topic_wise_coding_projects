import { Form, Link, redirect , useNavigate} from "react-router-dom";
import { FormInput} from "../components/index"
import { useDispatch } from "react-redux";
import { customFetch } from "../Utilies/index";
import {toast} from "react-toastify"
import { loginUser } from "../Features/UserSlice";
export const action = (store)=> async ({request})=>{
  let formData= await request.formData()
  let data= Object.fromEntries(formData)
  try{
    let response= await customFetch.post('/auth/local', data)
    store.dispatch(loginUser(response.data))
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
      dispatch(loginUser(response.data))
      toast.success("welcome guest user")
      navigate("/")
    }
    catch(error){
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
          // defaultValue="test@test.com"
          label="email"
        />
        <FormInput
          type="password"
          name="password"
          // defaultValue="secret"
          label="password"
        />
        <button className="btn btn-primary" type="submit">Login</button>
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
