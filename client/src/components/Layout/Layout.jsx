import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar"; // apna exact path check kar lein (e.g. ../Navbar/Navbar)

const Layout = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;