import { SessionContext, SessionProvider } from "@/context/session";
import { Stack } from "expo-router";
import { useContext } from "react";

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { layoutStyles } from "../styles/layout";

export default function RootLayout() {
  return (
    <SessionProvider>
      <AppStack />
    </SessionProvider>
  );
}

function AppStack() {
  const session = useContext(SessionContext);
  if (!session) {
    return null;
  }

  return (
    <Stack
      screenOptions={{ headerShown: false }}
      screenLayout={({ children }) => (
        <SafeAreaProvider>
          <SafeAreaView style={layoutStyles.screen}>
            {children}
          </SafeAreaView>
        </SafeAreaProvider>
      )}
    >
      <Stack.Protected guard={!session.isLoggedIn}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>

      <Stack.Protected guard={session.isLoggedIn}>
        <Stack.Screen name="home" />
        <Stack.Screen name="world-map" />
        <Stack.Screen name="location-storage" />
        <Stack.Screen name="region-folder" />
        <Stack.Screen name="location-details" />
      </Stack.Protected>
    </Stack>
  );
}
