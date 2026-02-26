import { useParams } from "react-router-dom";
import userData from "../UsersData/UsersData";
export default function UserDetails() {
  const { userId } = useParams();
  // console.log(userId);
  // console.log(userData);
  const user = userData.find((eachUser) => eachUser.id == userId);
  // loose equal to (==) compares the equality of two numbers but not there data type
  //   console.log(user);
  const { name, email, username, phone, website } = user;
  return (
    <center>
      <h3>UserDetails</h3>
      <hr />
      <hr />
      <p>{name}</p>
      <p>{username}</p>
      <p>{email}</p>
      <p>{website}</p>
      <p>{phone}</p>
    </center>
  );
}
