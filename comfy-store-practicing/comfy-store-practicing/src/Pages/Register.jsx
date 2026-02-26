import { Form, Link, redirect } from "react-router-dom";
import { FormInput } from "../components/index";
import { customFetch } from "../Utilies/index";
import { toast } from "react-toastify"

export const action = async ({ request }) => {
    const formData = await request.formData()
    const data = Object.fromEntries(formData)
    try {
        const response = await customFetch.post('/auth/local/register', data)
        console.log(response)
        toast.success("account created successfully")
        return redirect("/login")
    }
    catch (error) {
        console.log(error)
        const errorMessage = error.response.data.error.message || "please double check your credientials"
        toast.error(errorMessage)
        //   return null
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
                    placeholder="Enter Name"
                />
                <FormInput
                    type="email"
                    label="email"
                      name="email"
                    placeholder="Enter Email"
                />
                <FormInput
                    type="password"
                    label="password"
                    name="password"
                    placeholder="Enter Password"
                />
                <button className="btn btn-primary" type="submit">Register</button>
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
