import { useContext, useEffect, useState } from "react";
import {
  MessageCircle,
  Users,
  Settings,
  Search,
  Smile,
  Image,
  Send,
  LogOut,
} from "lucide-react";

import { logout } from "../services/auth";
import { getProfiles, getMyProfile } from "../services/profile";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user } = useContext(AuthContext);

  const [profiles, setProfiles] = useState([]);
  const [myProfile, setMyProfile] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    if (!user) return;

    loadData();
  }, [user]);

  async function loadData() {
    const mine = await getMyProfile(user.id);
    setMyProfile(mine.data);

    const users = await getProfiles(user.id);
    setProfiles(users.data || []);

    if (users.data?.length) {
      setSelectedUser(users.data[0]);
    }
  }

  async function handleLogout() {
    await logout();
    window.location.href = "/login";
  }

  return (
    <div className="h-screen flex bg-slate-100">

      <div className="w-80 bg-white border-r flex flex-col">

        <div className="p-6 border-b flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-600">
            Connect
          </h1>

          <button
            onClick={handleLogout}
            className="text-red-500"
          >
            <LogOut />
          </button>
        </div>

        <div className="flex gap-5 px-6 py-4">
          <MessageCircle className="text-blue-600" />
          <Users className="text-gray-500" />
          <Settings className="text-gray-500" />
        </div>

        <div className="px-5 pb-5">
          <div className="flex items-center bg-slate-100 rounded-xl px-3">
            <Search size={18} />
            <input
              placeholder="Search users..."
              className="w-full bg-transparent p-3 outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">

          {profiles.map((profile) => (

            <div
              key={profile.id}
              onClick={() => setSelectedUser(profile)}
              className={`flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-slate-100 ${
                selectedUser?.id === profile.id
                  ? "bg-blue-50"
                  : ""
              }`}
            >
              <div className="h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
                {(profile.username || profile.email)
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>
                <h3 className="font-semibold">
                  {profile.username || profile.email}
                </h3>

                <p className="text-sm text-gray-500">
                  {profile.email}
                </p>
              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="flex-1 flex flex-col">

        <div className="bg-white border-b px-8 py-5 flex justify-between items-center">

          <div>

            <h2 className="text-xl font-bold">
              {selectedUser
                ? selectedUser.username || selectedUser.email
                : "Select User"}
            </h2>

          </div>

          <div className="flex items-center gap-3">

            <div className="h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              {myProfile
                ? (myProfile.username || myProfile.email)
                    .charAt(0)
                    .toUpperCase()
                : "P"}
            </div>

            <span className="font-semibold">
              {myProfile
                ? myProfile.username || myProfile.email
                : ""}
            </span>

          </div>

        </div>

        <div className="flex-1 flex items-center justify-center text-gray-400 text-2xl">
          Messaging coming next...
        </div>

        <div className="bg-white border-t p-5 flex items-center gap-4">

          <Smile />

          <Image />

          <input
            placeholder="Type a message..."
            className="flex-1 border rounded-xl p-3 outline-none"
          />

          <button className="bg-blue-600 text-white p-3 rounded-xl">
            <Send />
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;