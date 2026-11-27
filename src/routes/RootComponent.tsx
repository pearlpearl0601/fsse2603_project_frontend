
import { useEffect, useState } from "react";
import { Outlet } from "@tanstack/react-router";
import { UserContext } from "../context/UserContext";
import { onAuthStateChanged } from "../authService/FirebaseAuthServce";
import type { UserData } from "../data/user/userData.type";

export default function RootComponent() {
  const [loginUser, setLoginUser] = useState<
    UserData | null | undefined
  >(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(setLoginUser);

    return () => {
      unsubscribe();
    };
  }, []);

  if (loginUser === undefined) {
    return <div>Checking login status...</div>;
  }

  return (
    <UserContext.Provider value={loginUser}>
      <Outlet />
    </UserContext.Provider>
  );
}
