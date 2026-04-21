import React from "react";
import { NavLink, Outlet } from "react-router-dom";
function College() {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>College Page</h2>
      <NavLink to="">Student</NavLink>
      <NavLink to="department">Department</NavLink>
      <NavLink to="details">Details</NavLink>
      <Outlet />
    </div>
  );
}

export default College;
