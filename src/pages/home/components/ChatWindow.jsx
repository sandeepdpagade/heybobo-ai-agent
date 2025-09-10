import { AiOutlineArrowUp, AiOutlineMenu, AiOutlinePlus } from "react-icons/ai";
import React, { useState, useRef, useEffect } from "react";

const ChatWindow = ({ toggleSidebar }) => {
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const textareaRef = useRef(null);

  const handleFileChange = (e) => {
    const uploadedFiles = Array.from(e.target.files);
    if (uploadedFiles.length) {
      setFiles((prev) => [...prev, ...uploadedFiles]);
    }
  };

  const handleFileRemove = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSendMessage = () => {
    if (!message.trim() && files.length === 0) return;

    const newMessage = { text: message, files: files };
    setChat([...chat, newMessage]);

    setMessage("");
    setFiles([]);
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [message]);

  return (
    <div className="flex-grow flex flex-col bg-[#212121] text-white h-screen">
      {/* Header */}
      <div className="p-4 border-b border-gray-700 flex justify-between items-center">
        {/* Hamburger icon for mobile */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden text-gray-300 hover:text-gray-100"
        >
          <AiOutlineMenu className="w-6 h-6" />
        </button>
        <div className="flex items-center text-xl font-semibold">Heybobo</div>
      </div>

      {/* Chat Area */}
      <div className="flex-grow overflow-y-auto p-6 space-y-4">
        {chat.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <h2 className="text-3xl font-semibold">
              What's on the agenda today?
            </h2>
          </div>
        ) : (
          chat.map((item, idx) => (
            <div key={idx} className="bg-[#303030] p-3 rounded-xl max-w-lg">
              {/* If there are images → show them in a flex row */}
              {item.files &&
                item.files.some((f) => f.type.startsWith("image/")) && (
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.files
                      .filter((f) => f.type.startsWith("image/"))
                      .map((file, fIdx) => (
                        <img
                          key={fIdx}
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                      ))}
                  </div>
                )}

              {/* Non-image files → stacked list */}
              {item.files &&
                item.files
                  .filter((f) => !f.type.startsWith("image/"))
                  .map((file, fIdx) => (
                    <div
                      key={fIdx}
                      className="bg-[#4e4f60] p-2 rounded mb-2 text-sm"
                    >
                      📎 {file.name}
                    </div>
                  ))}

              {/* Text Message */}
              {item.text && <p>{item.text}</p>}
            </div>
          ))
        )}
      </div>

      {/* Input Section */}
      <div className="w-full  p-4 border-t border-gray-700">
        <div className="flex flex-col bg-[#303030] rounded-2xl max-w-xl mx-auto px-3 py-2 gap-2">
          {/* Multiple File Previews */}
          {files.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {files.map((file, index) => (
                <div key={index} className="relative">
                  {file.type.startsWith("image/") ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt="preview"
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="bg-[#4e4f60] px-2 py-1 rounded text-sm max-w-[120px] truncate">
                      📎 {file.name}
                    </div>
                  )}
                  <button
                    onClick={() => handleFileRemove(index)}
                    className="absolute -top-2 -right-2 bg-black bg-opacity-60 p-1 rounded-full text-xs"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Input Row */}
          <div className="flex items-center gap-2">
            {/* File Upload */}
            <label
              htmlFor="file-upload"
              className="cursor-pointer bg-[#3F3F3F] text-white w-8 h-8 rounded-full hover:bg-gray-600 flex items-center justify-center"
            >
              <div>
                <AiOutlinePlus />
              </div>
              <input
                id="file-upload"
                type="file"
                multiple
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              rows={1}
              placeholder="Ask anything"
              className="flex-grow resize-none overflow-hidden bg-transparent text-gray-200 focus:outline-none py-2"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />

            {/* Send Button */}
            <button
              onClick={handleSendMessage}
              className="ml-2 bg-[#3F3F3F]  rounded-full w-8 h-8 hover:bg-gray-600 flex items-center justify-center"
            >
              <AiOutlineArrowUp />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
