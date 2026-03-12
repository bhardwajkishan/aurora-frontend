import { Mail, Menu, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

import UserAvatar from "../common/UserAvatar";
import NotificationBell from "../common/NotificationBell";

type Props = {
  openInbox: () => void;
  openSidebar: () => void;
};

export default function Topbar({ openInbox, openSidebar }: Props) {

  // Detect system theme or saved theme
  const getInitialTheme = () => {
    if (localStorage.theme === "dark") return true;
    if (localStorage.theme === "light") return false;

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  };

  const [darkMode, setDarkMode] = useState(getInitialTheme);

  // Apply theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [darkMode]);

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">

      {/* Mobile Menu */}
      <button
        className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        onClick={openSidebar}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* Search */}
      <input
        placeholder="Search task..."
        className="
          w-full sm:w-96
          bg-gray-200 dark:bg-gray-700
          text-gray-800 dark:text-gray-200
          placeholder-gray-500
          px-4 py-2.5
          rounded-xl
          outline-none
          focus:ring-2 focus:ring-green-500
          transition
        "
      />

      {/* Right Controls */}
      <div className="flex items-center gap-4">

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(prev => !prev)}
          className="
            p-2 rounded-lg
            hover:bg-gray-200
            dark:hover:bg-gray-700
            transition
          "
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Inbox */}
        <button
          onClick={openInbox}
          className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          aria-label="Open inbox"
        >
          <Mail size={20} />
        </button>

        {/* Notifications */}
        <NotificationBell />

        {/* Profile */}
        <UserAvatar />

      </div>

    </div>
  );
}