import React from "react";
import { Form, NavLink } from "react-router-dom";
import { FormInput, SubmitBtn } from "../components/index";
const Register = () => {
  return (
    <div className="grid place-items-center h-screen">
      <Form
        method="POST"
        className="flex flex-col items-center justify-center gap-y-4 bg-base-200 p-3 card w-96 shadow-lg"
      >
        <h4 className="text-2xl font-semibold">Register</h4>
        <FormInput
          type="text"
          name="userName"
          defaultValue="Username"
          label="username"
        />
        <FormInput
          type="email"
          name="identifier"
          defaultValue="test@test.com"
          label="email"
        />
        <FormInput
          type="password"
          name="password"
          defaultValue="secret"
          label="password"
        />
        <div className="mt-3">
          <SubmitBtn text="register" />
        </div>
        <button className="btn btn-secondary btn-block capitalize">
          guest user
        </button>
        <p>
          You're already a user{" "}
          <NavLink
            to="/login"
            className="link link-primary link-hover font-semibold"
          >
            Login
          </NavLink>
        </p>
      </Form>
    </div>
  );
};

export default Register;
