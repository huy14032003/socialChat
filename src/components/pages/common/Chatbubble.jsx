import React, { useState } from 'react'
import '../../../assets/css/chatbox.css'
const Chatbubble = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Haizz thui ở nhà đi bé 🥲", sender: "other" },

  ]);
  const [input, setInput] = useState("");
  const [openChatBox, setOpenChatBox] = useState(false);
  function closeChatBox() {
    const chatbox = document.querySelector(".chatbox");
    if (chatbox && openChatBox) {
      chatbox.classList.add('d-none')
      setOpenChatBox(false)
    }
    else {
      chatbox.classList.remove('d-none')
      setOpenChatBox(true)
    }
  }
  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { id: Date.now(), text: input, sender: "me" }]);
    setInput("");
  };
  return (
    <div className=''>
      <div className="chatbox position-fixed bottom-0 end-0 m-3 d-none">
        <div className="card shadow">
          {/* Header */}
          <div className="chatbox_header d-flex justify-content-between align-items-center p-2 border-bottom">
            <span className="fw-bold">Trần Quang Huy</span>
            <button onClick={closeChatBox} className="btn btn-sm btn-outline-dark">X</button>
          </div>

          {/* Nội dung chat */}
          <div className="chatbox_content p-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${msg.sender === "me" ? "me" : "other"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="chatbox_footer p-2 border-top d-flex gap-2">
            <input
              type="text"
              className="form-control rounded-5"
              placeholder="Aa"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button className="btn btn-primary  rounded-circle" onClick={sendMessage}>
              ➤
            </button>
          </div>
        </div>
      </div>

      <div onClick={closeChatBox} className='btn rounded-5 bg-light p-2'>
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.5"><path stroke-linecap="round" d="m7 14l1.995-2.395c.637-.763.955-1.145 1.338-1.145s.702.382 1.338 1.145l.658.79c.636.763.954 1.145 1.338 1.145c.383 0 .701-.382 1.338-1.145L17 10" /><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2S2 6.477 2 12c0 1.379.28 2.693.784 3.888c.279.66.418.99.436 1.24c.017.25-.057.524-.204 1.073L2 22l3.799-1.016c.549-.147.823-.22 1.073-.204c.25.018.58.157 1.24.436A10 10 0 0 0 12 22Z" /></g></svg>
      </div>

    </div>
  )
}

export default Chatbubble
