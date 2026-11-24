import { router, useLocalSearchParams } from "expo-router";
import { Pressable, Text, View } from "react-native";

import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles } from "../styles/home";

export default function RegionFolder() {
  const { name } = useLocalSearchParams<{ name?: string }>();

  return (
    <View style={styles.screen}>
      <Header>
        <Pressable onPress={() => router.dismissTo("/location-storage")}>
          <Text style={styles.navButton}>Regions</Text>
        </Pressable>
      </Header>
      <PageScroll>
        <View style={styles.regionsContent}>
          <Text style={styles.regionsTitle}>{name || "Region"}</Text>
        </View>
      </PageScroll>
    </View>
  );
}
