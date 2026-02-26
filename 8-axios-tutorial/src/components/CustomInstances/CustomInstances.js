import { useEffect } from "react";
import authFetch from "../Axios/Custom";
import axios from "axios";
let randomUserUrl = "https://randomuser.me/api";
const CustomInstances = () => {
  const getData = async () => {
    try {
      let response1 = await authFetch("/react-store-products");
      let response2 = await axios(randomUserUrl);
      let data1 = response1.data;
      let data2 = response2.data.results;
      // console.log(response1);
      // console.log(response2);
      console.log(data1);
      console.log(data2);
    } catch (error) {
      console.log(error.response);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return <div>CustomInstances</div>;
};
export default CustomInstances;
