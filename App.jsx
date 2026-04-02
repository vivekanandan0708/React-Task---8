import React, { useState } from "react";
import "./App.css";

function App() {
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSendMessage = () => {
    if (messageInput.trim() === "") return; // avoid empty messages
    setMessages([...messages, messageInput]);

    setMessageInput("");
  };

  return (
    <div className="app">
      <h1 className="title">Mini Chat App</h1>

      <div className="chat-container">
        {/* Input Section */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Type your message..."
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
          />

          <button onClick={handleSendMessage}>
            Send Message
          </button>
        </div>

        {/* Messages Display */}
        <div className="messages">
          {messages.length === 0 ? (
            <p className="empty">No messages yet...</p>
          ) : (
            messages.map((msg, index) => (
              <div className="message" key={index}>
                {msg}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;