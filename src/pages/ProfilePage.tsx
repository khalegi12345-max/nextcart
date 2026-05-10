import { useAuth } from "../features/auth/useAuth";
import PageWrapper from "../components/layout/PageWrapper";

const ProfilePage = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <PageWrapper>
      <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow mt-20">
        <h1 className="text-2xl font-bold mb-6">My Profile</h1>

        <div className="space-y-4">
          <div>
            <p className="text-gray-500 text-sm">Name</p>
            <p className="font-medium">{user.name}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-medium">{user.email}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="mt-8 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </PageWrapper>
  );
};

export default ProfilePage;