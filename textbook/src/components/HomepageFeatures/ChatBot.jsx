// src/components/ChatBot.jsx
import { useState } from "react";

export default function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { user: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ question: input, chat_history: messages }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { user: input, bot: data.answer }]);
    } catch (err) {
      setMessages((prev) => [...prev, { bot: "Error: Unable to get response." }]);
    }

    setLoading(false);
  };

  return (
    <div style={{
      position: "fixed", bottom: 20, right: 20, width: 320,
      background: "#001100", color: "#aaff00",
      padding: 20, borderRadius: 12, boxShadow: "0 0 15px #00ff00"
    }}>
      <div style={{ maxHeight: 250, overflowY: "auto" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            {m.user && <p><b>You:</b> {m.user}</p>}
            {m.bot && <p><b>Bot:</b> {m.bot}</p>}
          </div>
        ))}
        {loading && <p><i>Bot is typing...</i></p>}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        placeholder="Ask me anything..."
        style={{ width: "100%", padding: 8, marginTop: 10, borderRadius: 6, border: "1px solid #00ff00", background: "#002200", color: "#aaff00" }}
      />
      <button
        onClick={sendMessage}
        style={{ width: "100%", marginTop: 6, padding: 8, borderRadius: 6, border: "none", background: "#00ff00", color: "#001100", fontWeight: "bold", cursor: "pointer" }}
      >
        Send
      </button>
    </div>
  );
}
