import Ionicons from "@expo/vector-icons/Ionicons";
import { router, type Href } from "expo-router";
import { ReactNode, useContext } from "react";
import { Pressable, Text, View } from "react-native";

import { SessionContext } from "@/context/session";
import { styles } from "../styles/header";

type HeaderProps = {
  children?: ReactNode;
  backFallback?: Href;
  backTo?: Href;
  insidePaddedScreen?: boolean;
};

export default function Header({
  children,
  backFallback,
  backTo,
  insidePaddedScreen = true,
}: HeaderProps) {
  const session = useContext(SessionContext);

  async function handleLogout() {
    if (!session) {
      return;
    }

    await session.logout();
  }

  return (
    <View
      style={[styles.header, insidePaddedScreen && styles.insidePaddedScreen]}
    >
      {(backTo || backFallback) && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.leftAction}
          onPress={() => {
            if (backTo) {
              router.dismissTo(backTo);
            } else if (router.canGoBack()) {
              router.back();
            } else if (backFallback) {
              router.replace(backFallback);
            }
          }}
        >
          <Ionicons
            name="exit-outline"
            size={24}
            color={styles.navButton.color}
            accessible={false}
          />
        </Pressable>
      )}
      {children}
      {session?.isLoggedIn && (
        <Pressable style={styles.rightAction} onPress={handleLogout}>
          <Text style={styles.navButton}>Log out</Text>
        </Pressable>
      )}
    </View>
  );
}
