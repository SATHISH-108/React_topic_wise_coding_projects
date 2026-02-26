import { NavLink, Outlet } from "react-router-dom";
const About = () => {
  const NavLinkStyle = (obj) => {
    const { isActive } = obj;
    return {
      textDecoration: "none",
      fontSize: "20px",
      color: isActive ? "red" : "",
      fontWeight: isActive ? 700 : "",
    };
  };
  return (
    <div>
      <h3>About Us</h3>
      <p>
        Introducing "MixMaster," the ultimate party sidekick app that fetches
        cocktails from the hilarious Cocktails DB API. With a flick of your
        finger, you'll unlock a treasure trove of enchanting drink recipes
        that'll make your taste buds dance and your friends jump with joy. Get
        ready to shake up your mixology game, one fantastical mocktail at a
        time, and let the laughter and giggles flow!
      </p>
      <br />
      <center>
        <NavLink to="/about/company" style={NavLinkStyle}>
          Company
        </NavLink>
        &nbsp; &nbsp;&nbsp; &nbsp;
        <NavLink to="/about/person" style={NavLinkStyle}>
          person
        </NavLink>
        <Outlet />
      </center>
    </div>
  );
};

export default About;
