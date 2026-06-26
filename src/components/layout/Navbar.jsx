import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

function Navbar() {
  const { selectedChat } = useContext(ChatContext);

  return (
    <div className="h-20 bg-white border-b px-8 flex items-center justify-between">

      <div>

        <h2 className="text-xl font-bold">
          {selectedChat.name}
        </h2>

        <p className="text-sm">
          {selectedChat.online ? (
            <span className="text-green-500">● Online</span>
          ) : (
            <span className="text-gray-400">● Offline</span>
          )}
        </p>

      </div>

      <div className="flex items-center gap-3">

        <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          P
        </div>

        <span className="font-semibold">
          Prince
        </span>

      </div>

    </div>
  );
}

export default Navbar;