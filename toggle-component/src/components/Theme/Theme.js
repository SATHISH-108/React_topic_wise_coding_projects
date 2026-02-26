import { useState } from "react";
import { BsSunFill, BsMoonFill } from "react-icons/bs";
import "./Theme.css";
function Theme() {
  const [theme, setTheme] = useState(false);
  const toggleHandler = () => {
    let newDarkTheme = !theme;
    // let body = document.querySelector("body");
    // body.classList.toggle("dark-theme", newDarkTheme);
//OR
    //alternative setup
    document.body.classList.toggle("dark-theme", newDarkTheme) // best practice will work on the first click
    // document.body.classList.toggle("dark-theme", theme) //it will work after the first click (not recommended)
    setTheme(newDarkTheme);
  };
  return (
    <center style={{marginTop:"250px"}}>
      <button onClick={() => toggleHandler()} style={{border:"none", backgroundColor:"transparent", color:"red", fontSize:"35px"}}>
        {theme ? <BsMoonFill  /> : <BsSunFill />}
      </button>
    </center>
  );
}
export default Theme;