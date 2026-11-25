import AsyncStorage from "@react-native-async-storage/async-storage";
import { File, Paths } from "expo-file-system";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import {
  GestureDetector,
  GestureHandlerRootView,
  usePanGesture,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

import Footer from "../components/footer";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as headerStyles } from "../styles/header";
import { mapStyles } from "../styles/world-map";

export default function WorldMap() {
  const [mapUri, setMapUri] = useState<string | null>(null);
  const [mapSize, setMapSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [viewerSize, setViewerSize] = useState({ width: 0, height: 0 });
  const [isMapOpen, setIsMapOpen] = useState(false);
  const offsetX = useSharedValue(0);
  const dragStartX = useSharedValue(0);

  useEffect(() => {
    async function loadMap() {
      const storedMap = await AsyncStorage.getItem("worldMap");
      if (!storedMap) {
        return;
      }

      const savedMap = JSON.parse(storedMap);
      if (!new File(savedMap.uri).exists) {
        return;
      }

      setMapUri(savedMap.uri);
      setMapSize({ width: savedMap.width, height: savedMap.height });
    }

    loadMap().catch((error) => console.warn("Could not load map:", error));
  }, []);

  async function pickMap() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
    });

    if (!result.canceled) {
      const selectedMap = result.assets[0];
      const pickedFile = new File(selectedMap.uri);
      const savedFile = new File(
        Paths.document,
        `world-map-${Date.now()}${pickedFile.extension}`,
      );

      await pickedFile.copy(savedFile);

      const savedMap = {
        uri: savedFile.uri,
        width: selectedMap.width,
        height: selectedMap.height,
      };

      await AsyncStorage.setItem("worldMap", JSON.stringify(savedMap));

      setMapUri(savedMap.uri);
      setMapSize({
        width: selectedMap.width,
        height: selectedMap.height,
      });
    }
  }

  let displayedMapSize = viewerSize;

  if (mapSize && mapSize.width > 0 && mapSize.height > 0) {
    const scale = Math.max(
      viewerSize.width / mapSize.width,
      viewerSize.height / mapSize.height,
    );

    displayedMapSize = {
      width: mapSize.width * scale,
      height: mapSize.height * scale,
    };
  }

  const maxOffsetX = Math.max(
    0,
    (displayedMapSize.width - viewerSize.width) / 2,
  );

  const pan = usePanGesture({
    onActivate: () => {
      dragStartX.set(offsetX.get());
    },
    onUpdate: (event) => {
      const nextX = dragStartX.get() + event.translationX;
      offsetX.set(Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX)));
    },
  });

  const panStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offsetX.get() }],
  }));

  return (
    <View style={mapStyles.screen}>
      <Header>
        <Pressable onPress={() => router.dismissTo("/home")}>
          <Text style={headerStyles.navButton}>Home</Text>
        </Pressable>
        <Pressable onPress={() => router.push("/location-storage")}>
          <Text style={headerStyles.navButton}>Locations</Text>
        </Pressable>
      </Header>
      <PageScroll>
        <View style={mapStyles.content}>
          <View style={mapStyles.titleRow}>
            <Text style={mapStyles.title}>World Map</Text>
            <Pressable style={mapStyles.button} onPress={pickMap}>
              <Text style={mapStyles.buttonLabel}>Add</Text>
            </Pressable>
          </View>
          <Pressable
            style={mapStyles.preview}
            disabled={!mapUri}
            onPress={() => setIsMapOpen(true)}
          >
            {mapUri && (
              <Image
                style={mapStyles.image}
                source={{ uri: mapUri }}
                contentFit="cover"
              />
            )}
          </Pressable>
        </View>
      </PageScroll>
      <Footer />

      <Modal visible={isMapOpen} onRequestClose={() => setIsMapOpen(false)}>
        <Pressable
          style={mapStyles.closeButton}
          onPress={() => setIsMapOpen(false)}
        >
          <Text style={mapStyles.buttonLabel}>Close</Text>
        </Pressable>
        <GestureHandlerRootView
          style={mapStyles.gestureArea}
          onLayout={(event) => {
            const { width, height } = event.nativeEvent.layout;
            setViewerSize({ width, height });
          }}
        >
          {mapUri && (
            <GestureDetector gesture={pan}>
              <Animated.View style={[displayedMapSize, panStyle]}>
                <Image
                  draggable={false}
                  style={displayedMapSize}
                  source={{ uri: mapUri }}
                  contentFit="cover"
                />
              </Animated.View>
            </GestureDetector>
          )}
        </GestureHandlerRootView>
      </Modal>
    </View>
  );
}
