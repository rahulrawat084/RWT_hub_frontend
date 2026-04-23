import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Layout() {
  return (
    <div className="min-h-screen bg-dark-grid flex flex-col">
      <Navbar />
      
      {/* Spacer for fixed navbar */}
      <div className="h-20"></div>

      <main className="flex-grow w-full">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;