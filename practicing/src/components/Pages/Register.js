import React from "react";
import { Input, SubmitBtn } from "../index";
import { Form } from "react-router-dom";
export default function Register({ type, defaultValue, name, label }) {
  return (
    <div className="grid place-items-center h-[600px]">
      <h1 className="text-center font-semibold">Register</h1>
      <Form method="POST" className="card flex flex-col gap-4 w-96 bg-gray-700 p-8">
        <Input
          type="name"
          defaultValue="Enter Name"
          name="username"
          label="USER NAME"
        />
        <Input
          type="email"
          defaultValue="Enter Email"
          name="email"
          label="USER EMAIL"
        />
        <Input
          type="password"
          defaultValue="Enter Password"
          name="password"
          label="PASSWORD"
        />
        <SubmitBtn text="Register" />
      </Form>
    </div>
  );
}
