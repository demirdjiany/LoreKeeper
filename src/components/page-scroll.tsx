import type { ReactNode } from "react";
import { ScrollView, StyleSheet } from "react-native";

export default function PageScroll({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },

  scroll: {
    flex: 1,
  },
});
