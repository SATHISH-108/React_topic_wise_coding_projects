import {FormInput} from "../components/index"
import { Form, Link} from "react-router-dom"
import { customFetch } from "../utili/index"
import { toast } from "react-toastify"
export const action=(store)=>async({request})=>{
    const formData= await request.formData()
    // const {name,identifier, password}= Object.fromEntries(formData)
    const data= Object.fromEntries(formData)
    // console.log(data)
    // console.log( store.getState().user)
    try{
        let response= await customFetch.post("/auth/local/register", data)
        console.log(response)
        toast.success("Account created Successfully")
        return redirect("/login")
    }
    catch(error){
        console.log(error)
        const errorMessage= error.response.data.error.message || "Please double check your credientials"
        toast.error(errorMessage)
    }
}
const Register = () => {
    return (
        <div className="flex flex-col items-center justify-center grid  gap-2 mt-24">
            <h1>Register</h1>
            <Form method="POST" >
                <FormInput type="text" name="name" label="Username" placeholder="Enter Username" size="input input-md w-72"/>
                <FormInput type="email" name="identifier" label="Email" placeholder="Enter Email" size="input input-md w-72"/>
                <FormInput type="password" name="password" label="Password" placeholder="Enter Password" size="input input-md w-72"/>
                <button type="submit" className="btn btn-primary">Register</button>
                <p>if you're already login <Link to="/login" className="link lin-primary">Login</Link></p>
            </Form>
        </div>
    )
}
export default Register;

