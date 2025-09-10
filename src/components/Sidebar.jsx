import React from "react";
import { AiOutlineMenu } from "react-icons/ai"; // Import a hamburger icon

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {/* Overlay for mobile view when sidebar is open */}
      <div
        className={`fixed inset-0 bg-[#181818] bg-opacity-50 z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 block" : "opacity-0 hidden"
        }`}
        onClick={toggleSidebar}
      ></div>

      {/* Sidebar - Main container */}
      <div
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#181818] border-r border-gray-600 text-gray-300 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:static lg:translate-x-0`}
      >
        {/*
          Inner wrapper for the sidebar content.
          This wrapper will handle the width transition for desktop.
        */}
        <div
          className={`flex-grow flex flex-col transition-all duration-300 ${
            isOpen ? "w-64" : "w-20"
          }`}
        >
          {/* Top section with navigation */}
          <div className="flex-grow p-4 space-y-2 overflow-y-auto scroll-smooth custom-scrollbar">
            {/* Toggle button for desktop */}
            <div
              className={`hidden lg:flex justify-${
                isOpen ? "end" : "center"
              } p-2`}
            >
              <button
                onClick={toggleSidebar}
                className="text-gray-300 hover:text-gray-100"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h7"
                  />
                </svg>
              </button>
            </div>

            {/* Existing content... (no changes needed here) */}
            {/* New chat button */}
            <div className="flex items-center p-2 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors">
              <svg
                className="w-5 h-5 mr-3 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span
                className={`transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-0 hidden"
                }`}
              >
                New chat
              </span>
            </div>

            {/* Search */}
            <div className="flex items-center p-2 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors">
              <svg
                className="w-5 h-5 mr-3 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span
                className={`transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-0 hidden"
                }`}
              >
                Search chats
              </span>
            </div>

            {/* Placeholder for list of chats/links */}
            <div className="mt-4 border-t border-gray-700 pt-4">
              <div className="flex items-center p-2 rounded-lg hover:bg-gray-700 cursor-pointer">
                <span
                  className={`truncate transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0 hidden"
                  }`}
                >
                  Web Dev Mentor
                </span>
                <svg
                  className={`w-5 h-5 flex-shrink-0 ${
                    isOpen ? "hidden" : "block"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
              <div className="flex items-center p-2 rounded-lg hover:bg-gray-700 cursor-pointer">
                <span
                  className={`truncate transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0 hidden"
                  }`}
                >
                  React
                </span>
                <svg
                  className={`w-5 h-5 flex-shrink-0 ${
                    isOpen ? "hidden" : "block"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center p-3 rounded-lg hover:bg-gray-700 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-[#9F9F9F] flex-shrink-0 flex items-center justify-center text-white font-bold">
                M
              </div>
              <span
                className={`ml-3 truncate transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-0 hidden"
                }`}
              >
                User
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
