import axios from "axios";

const authFetch = axios.create({
  baseURL: "https://www.course-api.com",
  headers: {
    Application: "application/json",
  },
});
export default authFetch;
