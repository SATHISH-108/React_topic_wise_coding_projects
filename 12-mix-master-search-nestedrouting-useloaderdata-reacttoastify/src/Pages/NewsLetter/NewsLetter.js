import React from "react";
import { Form, redirect } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
// export const action = async (data) => {
//   const { request } = data;
const newsletterUrl = "https://www.course-api.com/cocktails-newsletter";
export const action = async (data) => {
  const { request } = data;
  const formData = await request.formData();
  const user = Object.fromEntries(formData);
  // console.log(formData);
  // console.log(data);
  // console.log(request);
  try {
    let response = await axios.post(newsletterUrl, user);
    // console.log(response);
    toast.success(response.data.msg);
    return redirect("/");
  } catch (error) {
    // toast.error(error?.response?.data?.msg);
    // return error;
    return toast.error(error.response.data.msg);
  }
};
const NewsLetter = () => {
  return (
    <center>
      <p>Our Newsletter</p>
      <Form method="POST">
        <div>
          <label>Name</label> &nbsp;&nbsp;
          <input
            type="text"
            placeholder="Enter Name"
            name="name"
            id="name"
            required
            // defaultValue="john"
          />
        </div>
        <br />
        <div>
          <label>Last Name</label> &nbsp; &nbsp;
          <input
            type="text"
            placeholder="Enter Name"
            name="lastName"
            id="lastName"
            required
            // defaultValue="smith"
          />
        </div>
        <br />
        <div>
          <label>Email</label> &nbsp; &nbsp;
          <input
            type="text"
            name="email"
            id="email"
            placeholder="Enter Email"
            defaultValue="test@test.com"
          />
        </div>
        <br />
        <button type="submit">Submit</button>
      </Form>
    </center>
  );
};

export default NewsLetter;
