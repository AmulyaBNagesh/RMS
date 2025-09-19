import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Navbar />
      <main className="flex-grow p-6">
        <Outlet /> {/* This is where the page content will load */}
      </main>
      <Footer />
    </div>
  );
}
