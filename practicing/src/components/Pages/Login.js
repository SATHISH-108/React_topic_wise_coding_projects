import React from "react";
import { Input, SubmitBtn } from "../../components/index";
import { Form } from "react-router-dom";
export default function Login() {
  return (
    <div className="grid place-items-center h-screen">
      <h1 className="text-center font-semibold">Login</h1>
      <Form
        method="post"
        className="card bg-gray-700 w-96 p-5 
        flex flex-col gap-4 shadow-lg"
      >
        <Input
          type="email"
          name="identifier"
          defaultValue="name@gmail.com"
          label="EMAIL"
        />
        <Input
          type="password"
          name="password"
          defaultValue="secret"
          label="PASSWORD"
        />
        <SubmitBtn text="Login" />
      </Form>
    </div>
  );
}
