import type { ReactNode } from "react";
import { ScrollView, StyleSheet, type StyleProp, type ViewStyle } from "react-native";

type PageScrollProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export default function PageScroll({ children, style }: PageScrollProps) {
  return (
    <ScrollView
      style={[styles.scroll, style]}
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
