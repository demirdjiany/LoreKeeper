import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useEffect, useState } from "react";

type Session = {
  isLoggedIn: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
};

export const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    async function loadSession() {
      try {
        const storedLogin = await AsyncStorage.getItem("isLoggedIn");
        setIsLoggedIn(storedLogin === "true");
      } catch (error) {
        console.warn("Could not load the session", error);
      } finally {
        setSessionReady(true);
      }
    }

    loadSession();
  }, []);

  async function login() {
    await AsyncStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  }

  async function logout() {
    await AsyncStorage.removeItem("isLoggedIn");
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
