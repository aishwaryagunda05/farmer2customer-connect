// src/components/FarmerChatbot.js
import React, { useState } from 'react';
import axios from 'axios';

function FarmerChatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput('');

    try {
      const res = await axios.post('http://localhost:5000/api/chatbot', { message: input });
      const botReply = { sender: 'bot', text: res.data.reply };
      setMessages((prev) => [...prev, botReply]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open ? (
        <div className="w-80 bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col overflow-hidden">
          <div className="bg-green-600 text-white px-4 py-2 flex justify-between items-center">
            <span>👨‍🌾 Help Chat</span>
            <button onClick={() => setOpen(false)} className="font-bold">×</button>
          </div>
          <div className="p-3 h-80 overflow-y-auto space-y-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`text-sm p-2 rounded-md ${
                  msg.sender === 'user' ? 'bg-green-100 text-right' : 'bg-gray-100 text-left'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="p-2 border-t flex gap-2">
            <input
              className="flex-1 border border-gray-300 rounded-md px-2 py-1 text-sm"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-green-600 text-white px-3 py-1 rounded-md text-sm"
            >
              Send
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-700 text-sm"
        >
          ❓ Help
        </button>
      )}
    </div>
  );
}

export default FarmerChatbot;
