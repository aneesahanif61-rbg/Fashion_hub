import { useEffect, useRef } from "react";
import { useAuth } from "@clerk/react";
import useApi from "../../hooks/useApi";

// Saves the signed in user in MongoDB (runs once after login). Shows nothing.
const UserSync = () => {
  const { isSignedIn } = useAuth();
  const authApi = useApi();
  const synced = useRef(false);

  useEffect(() => {
    if (!isSignedIn) {
      synced.current = false;
      return;
    }
    if (synced.current) return;

    synced.current = true;
    authApi.get("/users/me").catch((error) => console.log("User sync failed:", error.message));
  }, [isSignedIn, authApi]);

  return null;
};

export default UserSync;
//ye kam UserSync//