import { useState, useContext } from "react";
import { Image, Smile, Send } from "lucide-react";
import { ChatContext } from "../../context/ChatContext";

function MessageInput() {
  const [text, setText] = useState("");

  const { sendMessage } = useContext(ChatContext);

  function handleSend() {
    sendMessage(text);
    setText("");
  }

  return (
    <div className="bg-white border-t p-4 flex items-center gap-4">
      <Smile className="text-gray-500 cursor-pointer" />

      <Image className="text-gray-500 cursor-pointer" />

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 border rounded-xl px-4 py-3 outline-none"
        placeholder="Type a message..."
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSend();
        }}
      />

      <button
        onClick={handleSend}
        className="bg-blue-600 p-3 rounded-xl text-white hover:bg-blue-700"
      >
        <Send size={18} />
      </button>
    </div>
  );
}

export default MessageInput;