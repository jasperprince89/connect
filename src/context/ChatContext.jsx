import { createContext, useState } from "react";

export const ChatContext = createContext();

const initialChats = [
  {
    id: 1,
    name: "John",
    message: "Hey bro 👋",
    online: true,
    messages: [
      { id: 1, own: false, text: "Hey Prince 👋", time: "10:30 AM" },
      { id: 2, own: true, text: "Hi John!", time: "10:31 AM" },
      { id: 3, own: false, text: "How are you?", time: "10:32 AM" },
    ],
  },
  {
    id: 2,
    name: "Sarah",
    message: "Meeting at 5?",
    online: false,
    messages: [
      { id: 1, own: false, text: "Meeting at 5?", time: "9:20 AM" },
      { id: 2, own: true, text: "Sure 👍", time: "9:21 AM" },
    ],
  },
  {
    id: 3,
    name: "David",
    message: "Thank you!",
    online: true,
    messages: [
      { id: 1, own: false, text: "Thank you 😊", time: "Yesterday" },
      { id: 2, own: true, text: "You're welcome.", time: "Yesterday" },
    ],
  },
  {
    id: 4,
    name: "Church Group",
    message: "Sunday Service 10AM",
    online: false,
    messages: [
      { id: 1, own: false, text: "Sunday Service 10AM", time: "Yesterday" },
    ],
  },
];

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(initialChats);
  const [selectedChatId, setSelectedChatId] = useState(1);

  const selectedChat = chats.find((c) => c.id === selectedChatId);

  function sendMessage(text) {
    if (!text.trim()) return;

    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChatId
          ? {
              ...chat,
              message: text,
              messages: [
                ...chat.messages,
                {
                  id: Date.now(),
                  own: true,
                  text,
                  time,
                },
              ],
            }
          : chat
      )
    );
  }

  return (
    <ChatContext.Provider
      value={{
        chats,
        selectedChat,
        setSelectedChatId,
        sendMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}