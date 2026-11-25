import { ReactNode, useContext } from "react";
import { Pressable, Text, View } from "react-native";

import { SessionContext } from "@/context/session";
import { styles } from "../styles/header";

export default function Header({ children }: { children: ReactNode }) {
  const session = useContext(SessionContext);

  async function handleLogout() {
    if (!session) {
      return;
    }

    await session.logout();
  }

  return (
    <View style={styles.header}>
      {children}
      {session?.isLoggedIn && (
        <Pressable onPress={handleLogout}>
          <Text style={styles.navButton}>Log out</Text>
        </Pressable>
      )}
    </View>
  );
}
