import * as SecureStore from "expo-secure-store";
import { createContext, ReactNode, useEffect, useState } from "react";

type User = {
  id: string;
  email: string;
};

type Session = {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
};

export const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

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
          const data = await response.json();
          setToken(token);
          setUser(data.user);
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

  async function login(token: string, user: User) {
    await SecureStore.setItemAsync("token", token);
    setToken(token);
    setUser(user);
    setIsLoggedIn(true);
  }

  async function logout() {
    await SecureStore.deleteItemAsync("token");
    setToken(null);
    setUser(null);
    setIsLoggedIn(false);
  }

  if (!sessionReady) {
    return null;
  }

  return (
    <SessionContext.Provider value={{ isLoggedIn, login, logout, user, token }}>
      {children}
    </SessionContext.Provider>
  );
}
