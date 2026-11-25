import { ReactNode, useContext } from "react";
import { Pressable, Text, View } from "react-native";

import { SessionContext } from "@/context/session";
import { styles } from "../styles/header";

type HeaderProps = {
  children: ReactNode;
};

export default function Header({ children }: HeaderProps) {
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
        <Pressable style={styles.rightAction} onPress={handleLogout}>
          <Text style={styles.navButton}>Log out</Text>
        </Pressable>
      )}
    </View>
  );
}
