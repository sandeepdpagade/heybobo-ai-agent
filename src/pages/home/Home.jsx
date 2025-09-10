import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import ChatWindow from "./components/ChatWindow";

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); h

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div className={"flex-grow transition-all duration-300"}>
        <ChatWindow toggleSidebar={toggleSidebar} />
      </div>
    </div>
  );
};

export default Home;
