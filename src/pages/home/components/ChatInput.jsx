import React from 'react';

const ChatInput = () => {
  return (
    <div className="w-full flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl">
        <input
          type="text"
          placeholder="Ask anything"
          className="w-full py-3 pl-4 pr-16 text-gray-200 bg-[#40414f] rounded-xl focus:outline-none focus:ring-1 focus:ring-white"
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center space-x-2">
          <button>
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v2m14-4H5m14 0a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v2a2 2 0 002 2" />
            </svg>
          </button>
          <button>
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;