import { ImageBackground } from "expo-image";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { styles } from "../styles/home";

export default function Home() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}> World Overview </Text>
      </View>
      <View style={styles.cards}>
        <View>
          <Pressable onPress={() => router.push("/world-map")}>
            <ImageBackground
              source={require("../../assets/images/World-map-btn-background.png")}
              style={styles.cardImage}
              imageStyle={styles.cardPhoto}
              contentFit="cover"
            >
              <Text style={styles.cardTitle}>World Map</Text>
            </ImageBackground>
          </Pressable>
        </View>
        <View>
          <Pressable onPress={() => router.push("/location-storage")}>
            <ImageBackground
              source={require("../../assets/images/Location-btn-background.png")}
              style={styles.cardImage}
              imageStyle={styles.cardPhoto}
              contentFit="cover"
            >
              <Text style={styles.cardTitle}>Locations</Text>
            </ImageBackground>
          </Pressable>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}> @Lorekeeper </Text>
      </View>
    </View>
  );
}
