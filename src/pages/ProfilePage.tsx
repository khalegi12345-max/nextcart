import { useState } from "react";
import ProfileSidebar from "../components/profile/ProfileSidebar";
import ProfileOverview from "../components/profile/ProfileOverview";
import ProfileSecurity from "../components/profile/ProfileSecurity";
import ProfileOrders from "../components/profile/ProfileOrders";
import { useAuth } from "../features/auth/useAuth";

const ProfilePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-4 gap-8">
      <ProfileSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="md:col-span-3 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow">
        {activeTab === "overview" && <ProfileOverview />}
        {activeTab === "orders" && <ProfileOrders />}
        {activeTab === "security" && <ProfileSecurity />}
      </div>
    </div>
  );
};

export default ProfilePage;