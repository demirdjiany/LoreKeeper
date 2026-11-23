import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

import Footer from "../components/footer";
import Header from "../components/header";
import { styles } from "../styles/home";

export default function LocationStorage() {
  return (
    <View style={styles.screen}>
      <Header>
        <Pressable onPress={() => router.dismissTo("/home")}>
          <Text style={styles.navButton}>Home</Text>
        </Pressable>
        <Pressable onPress={() => router.dismissTo("/world-map")}>
          <Text style={styles.navButton}>World Map</Text>
        </Pressable>
      </Header>
      <Text> Location Storage </Text>
      <Footer />
    </View>
  );
}
