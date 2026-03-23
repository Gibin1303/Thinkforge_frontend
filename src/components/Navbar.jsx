import React, { useState, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import { createUser } from "../../services/walletService";

export default function Navbar() {
  const storedName = localStorage.getItem("name");
  const storedUserId = localStorage.getItem("userId");

  const [open, setOpen] = useState(false);
  const [showInput, setShowInput] = useState(!storedUserId); 
  const [name, setUserName] = useState("");

  const user = storedName || "Create User";

  useEffect(() => {
    if (!storedUserId) setOpen(true);
  }, [storedUserId]);

  const handleCreateUser = async () => {
    if (!name.trim()) return alert("Enter a name");

    try {
      const res = await createUser({ name });

      localStorage.setItem("userId", res.data.userId);
      localStorage.setItem("name", name);

      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("User creation failed");
    }
  };

  const removeUser = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("name");
    window.location.reload();
  };

  return (
    <header className="bg-[#0b0b0b] border-b border-zinc-800 mb-10">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* USER DROPDOWN */}
          <div className="relative">
            <div
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-black font-bold">
                {user.charAt(0).toUpperCase()}
              </div>

              <span className="text-sm font-medium">{user}</span>

              <ChevronDown size={20} className="text-gray-400" />
            </div>

            {open && (
              <div className="absolute mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-lg shadow-lg z-50 p-2 space-y-2">
                {!showInput ? (
                  <>
                    <button
                      onClick={() => setShowInput(true)}
                      className="w-full text-left px-3 py-2 hover:bg-zinc-800 text-sm rounded"
                    >
                      Create New User
                    </button>

                    <button
                      onClick={removeUser}
                      className="w-full text-left px-3 py-2 hover:bg-zinc-800 text-sm text-red-400 rounded"
                    >
                      Remove User
                    </button>
                  </>
                ) : (
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Enter name"
                      value={name}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full bg-zinc-800 px-3 py-2 rounded text-sm outline-none"
                    />

                    <button
                      onClick={handleCreateUser}
                      className="w-full bg-emerald-500 text-black py-2 rounded text-sm font-medium"
                    >
                      Create
                    </button>

                    {/* 👇 Disable cancel if no user exists */}
                    {storedUserId && (
                      <button
                        onClick={() => setShowInput(false)}
                        className="w-full text-xs text-gray-400"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* NAV */}
          <nav className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="text-white font-medium">
              Home
            </a>
            <a href="#" className="hover:text-white">
              Customers
            </a>
            <a href="#" className="hover:text-white">
              Settings
            </a>
          </nav>
        </div>

        {/* SEARCH */}
        <div className="relative w-64 hidden md:flex">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            placeholder="Search"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-2 pl-9 pr-3 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>
    </header>
  );
}



