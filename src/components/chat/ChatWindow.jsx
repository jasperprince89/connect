import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";
import MessageInput from "./MessageInput";

function ChatWindow() {
  const { selectedChat } = useContext(ChatContext);

  return (
    <div className="flex flex-col flex-1 bg-slate-50">
      <div className="flex-1 overflow-y-auto p-8">
        {selectedChat.messages.map((message) => (
          <div
            key={message.id}
            className={`flex mb-5 ${
              message.own ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-md rounded-2xl px-5 py-3 shadow ${
                message.own
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              <p>{message.text}</p>

              <p
                className={`text-xs mt-2 ${
                  message.own
                    ? "text-blue-100"
                    : "text-gray-400"
                }`}
              >
                {message.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      <MessageInput />
    </div>
  );
}

export default ChatWindow;