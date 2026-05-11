import { useAuth } from "../../features/auth/useAuth";
import { useState } from "react";

const ProfileOverview = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold dark:text-white">
        Profile Information
      </h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-3 rounded-xl border dark:bg-gray-700 dark:text-white"
      />

      <button
        onClick={() => updateProfile({ name })}
        className="bg-indigo-600 text-white px-6 py-2 rounded-xl"
      >
        Save Changes
      </button>
    </div>
  );
};

export default ProfileOverview;