import { ImageBackground } from "expo-image";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

import Footer from "../components/footer";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles } from "../styles/home";

export default function Home() {
  return (
    <View style={styles.screen}>
      <Header>
        <Text style={styles.title}>World Overview</Text>
      </Header>
      <PageScroll style={styles.cardScroll}>
        <View style={styles.cards}>
          <View style={styles.card}>
            <Pressable style={styles.card} onPress={() => router.push("/world-map")}>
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
          <View style={styles.card}>
            <Pressable style={styles.card} onPress={() => router.push("/location-storage")}>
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
      </PageScroll>
      <Footer />
    </View>
  );
}
