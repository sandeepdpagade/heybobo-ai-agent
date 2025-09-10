import React from 'react';
import ChatInput from './ChatInput';

const ChatWindow = () => {
  return (
    <div className="flex-grow flex flex-col bg-[#343541] text-white">
      {/* Header section */}
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-semibold text-center">ChatGPT 5</h1>
      </div>
      
      {/* Main chat area - this is where messages would go */}
      <div className="flex-grow flex items-center justify-center p-4 text-center">
        <div>
          <h2 className="text-3xl font-semibold mb-2">Hey, Webbirth. Ready to dive in?</h2>
        </div>
      </div>
      
      {/* Input component */}
      <ChatInput />
    </div>
  );
};

export default ChatWindow;