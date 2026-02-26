import React, { useEffect, useState } from "react";
let url = "https://jsonplaceholder.typicode.com/use";
export default function UseEffect3() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState({
    status: false,
    msg: "",
  });
  // console.log(userData);
  const getUserDetails = async (url) => {
    setLoading(true);
    setIsError({ status: false, msg: "" });
    try {
      // debugger and breakpoints
      // debugger;
      let response = await fetch(url);
      // console.log(data);
      let data = await response.json();
      // let data = await response.json();
      console.log(data);
      setUserData(data);
      setLoading(false);
      setIsError({ status: false, msg: "" });
      // console.log(response);
      if (response.status === 404) {
        throw new Error("data not found");
      }
    } catch (error) {
      // console.log(error);
      setLoading(false);
      setIsError({
        status: true,
        // msg: "something went wrong. pls try again",
        msg: error.message || "something went wrong. pls try again",
      });
    }
  };
  useEffect(() => {
    getUserDetails(url);
  }, []);
  if (loading) {
    return (
      <div>
        <h3>Loading...</h3>
      </div>
    );
  }
  if (isError.status) {
    return (
      <div>
        <h3 style={{ color: "red" }}>{isError.msg}</h3>
      </div>
    );
  }
  return (
    <div>
      {userData.map((each) => {
        const { id, name, phone, username, website } = each;
        return (
          <div key={id}>
            <p>{name}</p>
          </div>
        );
      })}
    </div>
  );
}
