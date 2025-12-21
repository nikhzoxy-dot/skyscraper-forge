import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="md:ml-20 pt-16 md:pt-0">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
