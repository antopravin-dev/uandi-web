import React, { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

type LayoutProps = {
  children: ReactNode;
  className?: string;
};

const Layout: React.FC<LayoutProps> = ( { className, children }) => {
  return (
    <div className="flex flex-col bg-white text-black">
      <Header />
        <main className={`w-full ${className || ''}`}>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
