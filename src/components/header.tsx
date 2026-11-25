import type { ReactNode } from "react";
import { View } from "react-native";

import { styles } from "../styles/header";

export default function Header({ children }: { children: ReactNode }) {
  return <View style={styles.header}>{children}</View>;
}
