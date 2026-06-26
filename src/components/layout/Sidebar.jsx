import {
  MessageCircle,
  Users,
  Settings,
  Search,
} from "lucide-react";

import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

const chats = [
  {
    id: 1,
    name: "John",
    message: "Hey bro 👋",
    time: "10:45 AM",
    online: true,
  },
  {
    id: 2,
    name: "Sarah",
    message: "Meeting at 5?",
    time: "09:20 AM",
    online: false,
  },
  {
    id: 3,
    name: "David",
    message: "Thank you!",
    time: "Yesterday",
    online: true,
  },
  {
    id: 4,
    name: "Church Group",
    message: "Sunday Service 10AM",
    time: "Yesterday",
    online: false,
  },
];

function Sidebar() {
  const { chats, selectedChat, setSelectedChatId } =
  useContext(ChatContext);

  return (
    <div className="w-96 h-screen bg-white border-r flex flex-col">

      <div className="p-6">

        <h1 className="text-3xl font-bold text-blue-600">
          Connect
        </h1>

        <div className="flex gap-5 mt-6 text-gray-500">

          <MessageCircle className="text-blue-600 cursor-pointer"/>

          <Users className="cursor-pointer"/>

          <Settings className="cursor-pointer"/>

        </div>

      </div>

      <div className="px-5">

        <div className="flex items-center bg-slate-100 rounded-xl px-4">

          <Search size={18}/>

          <input
            className="w-full bg-transparent p-3 outline-none"
            placeholder="Search chats..."
          />

        </div>

      </div>

      <div className="mt-5 overflow-auto">

        {chats.map((chat) => (

          <div
            key={chat.id}
            onClick={() => setSelectedChatId(chat.id)}
            className={`flex justify-between items-center px-5 py-4 cursor-pointer transition ${
              selectedChat.id === chat.id
                ? "bg-blue-50"
                : "hover:bg-slate-100"
            }`}
          >

            <div className="flex gap-3">

              <div className="relative">

                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {chat.name.charAt(0)}
                </div>

                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></div>
                )}

              </div>

              <div>

                <h3 className="font-semibold">
                  {chat.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {chat.message}
                </p>

              </div>

            </div>

            <span className="text-xs text-gray-400">
              {chat.time}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Sidebar;