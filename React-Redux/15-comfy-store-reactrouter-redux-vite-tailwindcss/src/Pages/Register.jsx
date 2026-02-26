import { Form, Link, redirect } from "react-router-dom";
import { FormInput, SubmitBtn } from "../components/index";
import { customFetch } from "../utils/index";
import {toast} from "react-toastify"
export const action= async (argument)=>{
  const {request}= argument;
// console.log(request)
//or
// export const action= async({request})=>{
  const formData= await request.formData()
  const data= Object.fromEntries(formData)
  // console.log(data) //{username:"sathish", email:"sathish91577@gmail.com", password:"Sathish91577@"}
  try{
    const response= await customFetch.post('/auth/local/register', data)
    ///auth/local/register
    console.log(response)// {data: jwt :"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NjY4MCwiaWF0IjoxNzM1ODQwNjE1LCJleHAiOjE3Mzg0MzI2MTV9.h8Dpb_r5-8-cKJTfobfeGRxvs8zcIWNzkBZiQCdAPvA", 
//user :{id:6680,username: 'Sathish_frontend', email: 'sathishfrontend@gmail.com', provider: 'local', confirmed: true, …}}
// once you registered it returns the jwt token and user details like username, email
    toast.success("account created successfully")
    return redirect("/login")
  }
  catch(error){
    console.log(error)
    // const errorMessage = error?.response?.data?.error?.message || "please double check your credentials"
    //or
    const errorMessage = error.response.data.error.message || "please double check your credientials"
    toast.error(errorMessage)
  return null
}
}
const Register = () => {
  return (
    <section className="h-screen grid place-items-center">
      <Form
        method="POST"
        className="card bg-base-100 w-96 p-8 shadow-lg flex flex-col gap-y-4"
      >
        <h4 className="text-center font-bold text-3xl capitalize">register</h4>
        <FormInput
          type="text"
          label="username"
          name="username"
          // defaultValue="james2 smith"
        />
        <FormInput
          type="email"
          label="email"
          name="email"
          // name="identifier"
          // defaultValue="james2@gmail.com"
        />
        <FormInput
          type="password"
          label="password"
          name="password"
      //  defaultValue="secret"
        />
        <div className="mt-4">
          <SubmitBtn text="register" />
        </div>
        <p className="text-center">
          Already a member?
          <Link
            to="/login"
            className="capitalize ml-2 link-primary link link-hover"
          >
            login
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Register;
