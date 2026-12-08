"use client";

import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";

const Main = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Main;
