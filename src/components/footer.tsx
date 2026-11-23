import { Text, View } from "react-native";

import { styles } from "../styles/home";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>@Lorekeeper</Text>
    </View>
  );
}
