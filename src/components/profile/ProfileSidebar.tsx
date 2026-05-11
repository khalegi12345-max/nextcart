interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const ProfileSidebar = ({ activeTab, setActiveTab }: Props) => {
  const tabs = ["overview", "orders", "security"];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`block w-full text-left p-2 rounded-lg capitalize ${
            activeTab === tab
              ? "bg-indigo-600 text-white"
              : "text-gray-600 dark:text-gray-300"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default ProfileSidebar;