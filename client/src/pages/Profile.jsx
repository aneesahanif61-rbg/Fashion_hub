import { useUser } from "@clerk/react";

const Profile = () => {
  const { user } = useUser();

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">My Profile</h1>
      <p className="mt-3">Name: {user?.fullName}</p>
      <p>Email: {user?.primaryEmailAddress?.emailAddress}</p>
    </div>
  );
};

export default Profile;