import React from "react";
import { Form, NavLink } from "react-router-dom";
import { FormInput, SubmitBtn } from "../components/index";
const Login = () => {
  return (
    <div className="h-screen grid place-items-center">
      <Form
        method="POST"
        className="bg-base-200 p-8 card flex flex-col items-center justify-center gap-y-3 shadow-lg w-96"
      >
        <h4 className="text-2xl font-semibold">Login</h4>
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
          <SubmitBtn text="Login" />
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-block capitalize"
        >
          guest user
        </button>
        <p>
          Not Yet?{" "}
          <NavLink
            to="/register"
            className="link link-primary link-hover capitalize font-semibold"
          >
            register
          </NavLink>
        </p>
      </Form>
    </div>
  );
};

export default Login;
