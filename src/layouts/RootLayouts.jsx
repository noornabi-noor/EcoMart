import React from "react";
import { Outlet } from "react-router";
import Navbar from "../pages/shared/Navbar/Navbar";

const RootLayouts = () => {
  return (
    <div>
      <Navbar/>
      <Outlet />
    </div>
  );
};

export default RootLayouts;