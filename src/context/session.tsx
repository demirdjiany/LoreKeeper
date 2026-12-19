import * as SecureStore from "expo-secure-store";
import { createContext, ReactNode, useEffect, useState } from "react";

type Session = {
  isLoggedIn: boolean;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    async function loadSession() {
      try {
        //gets the token to check if the user is logged in
        const token = await SecureStore.getItemAsync("token");

        if (!token) {
          setIsLoggedIn(false);
          return;
        }

        const url = `${process.env.EXPO_PUBLIC_API_URL}/auth/me`;

        //Verifies the stored token with the backend
        const response = await fetch(url, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          setIsLoggedIn(true);
        } else if (response.status === 401 || response.status === 404) {
          await logout();
        }
      } catch (error) {
        console.warn("Could not load the session", error);
      } finally {
        setSessionReady(true);
      }
    }

    loadSession();
  }, []);

  async function login(token: string) {
    await SecureStore.setItemAsync("token", token);
    setIsLoggedIn(true);
  }

  async function logout() {
    await SecureStore.deleteItemAsync("token");
    setIsLoggedIn(false);
  }

  if (!sessionReady) {
    return null;
  }

  return (
    <SessionContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </SessionContext.Provider>
  );
}
