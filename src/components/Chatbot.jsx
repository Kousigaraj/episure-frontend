import { useState } from "react";
import { BsChatFill } from "react-icons/bs";
import { IoSend, IoCloseOutline } from "react-icons/io5";
import { toast } from "react-toastify";

export default function Chatbot({ disease }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! Upload an image and I can help explain possible findings." },
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const handleSend = async () => {
  if (!input.trim()) return;

  const userText = input.trim();
  const userMessage = { sender: "user", text: userText };

  setMessages((prev) => [...prev, userMessage]);
  setInput("");

  // ✅ If no prediction available, do not call API
  if (!disease) {
    const botMessage = {
      sender: "bot",
      text: "⚠️ Please upload a skin image and click 'Diagnose' first. Then I can help you with doubts.",
    };
    setMessages((prev) => [...prev, botMessage]);
    return;
  }

  // show typing bubble
  const typingMessage = { sender: "bot", text: "Typing..." };
  setMessages((prev) => [...prev, typingMessage]);

  try {
    const res = await fetch("http://localhost:8000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        disease,
        question: userText,
      }),
    });

    if (!res.ok) {
      toast.error("Chat request failed. Please try again.");
      throw new Error("Chat request failed");
    } 

    const data = await res.json();

    // remove typing + show response
    setMessages((prev) => {
      const updated = prev.slice(0, -1);
      return [...updated, { sender: "bot", text: data.answer }];
    });

    } catch (err) {
      console.error(err);
      toast.error("Server not responding. Please try again.");
      setMessages((prev) => {
        const updated = prev.slice(0, -1);
        return [...updated, { sender: "bot", text: "❌ Server not responding. Please try again." }];
      });
    }
  };

  return (
    <div className="fixed right-6 bottom-6 z-50">
      <div className="flex flex-col items-end">
        {open && (
          <div className="w-90 glass-card border border-gray-100 rounded-2xl p-4 shadow-lg mb-3">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-indigo-700">EpiSure Chat</h3>
                <p className="text-xs text-gray-500">
                  {disease ? `Diagnosis: ${disease}` : "No diagnosis yet"}
                </p>
              </div>
              <button onClick={() => setOpen(false)} className="text-gray-500"><IoCloseOutline className="text-xl"/></button>
            </div>

            <div className="h-80 overflow-y-auto border rounded-xl p-2 mb-3 bg-linear-to-br from-indigo-50 to-cyan-50">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`my-2 max-w-full flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <p
                    className={`p-2 rounded-lg w-fit max-w-[80%] ${
                      msg.sender === "user"
                        ? "bg-linear-to-r from-blue-500 to-cyan-400 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {msg.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={disease ? "Ask about your diagnosis..." : "Upload image & diagnose first..."}
                disabled={!disease}
                className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none disabled:opacity-60 disabled:cursor-not-allowed"
              />
              <button
                onClick={handleSend}
                disabled={!disease}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <IoSend className="text-lg"/>
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">⚠️ EpiSure may be wrong. Consult a doctor.</p>
          </div>
        )}

        <button
          onClick={() => setOpen((s) => !s)}
          className="w-14 h-14 rounded-full btn-primary flex items-center justify-center shadow-xl"
        >
          <BsChatFill />
        </button>
      </div>
    </div>
  );
}
