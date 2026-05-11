import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";

const UserMenu = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  // ✅ اگر لاگین نیست
  if (!user) {
    return (
      <Link
        to="/auth"   // ✅ مسیر درست
        className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition"
      >
        Login
      </Link>
    );
  }

  return (
    <div className="relative">
      {/* Avatar */}
      <button
        onClick={() => setOpen(!open)}
        className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold"
      >
        {user.name.charAt(0).toUpperCase()}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700 p-2 space-y-1 z-50">
          
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm dark:text-gray-200"
          >
            Profile
          </Link>

          <button
            onClick={() => {
              logout();
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-red-500"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;