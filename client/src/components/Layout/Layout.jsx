import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";
import Footer from "./Footer";
import UserSync from "../common/UserSync";

// Navbar + page content + Footer, shared by every page
const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <UserSync/>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
};

export default Layout;