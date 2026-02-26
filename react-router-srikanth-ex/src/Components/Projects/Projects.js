import { Link, Outlet } from "react-router-dom";
export default function Projects() {
  return (
    <center>
      <h2>Projects</h2>
      <hr />
      <Link to="/projects/featured"> FeaturedProjects</Link> &nbsp; &nbsp;
      <Link to="/projects/new">New Projects</Link>
      <br />
      <br />
      <Outlet />
      {/* 1. if you click on FeaturedProjects Link it will (Outlet) rendered FeaturedProject
      component    ----Outlet
      2.if you click on NewProject Link it will (Outlet) rendered NewProject
      component      ---- Outlet */}
    </center>
  );
}
