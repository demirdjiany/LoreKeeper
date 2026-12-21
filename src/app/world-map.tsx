import { File } from "expo-file-system";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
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
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { layoutStyles } from "../styles/layout";

import { SessionContext } from "@/context/session";
import Footer from "../components/footer";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as headerStyles } from "../styles/header";
import { mapStyles } from "../styles/world-map";

type WorldMapEntry = {
  id: string;
  uri: string;
  width: number;
  height: number;
};

export default function WorldMap() {
  const [maps, setMaps] = useState<WorldMapEntry[]>([]);
  const [openMap, setOpenMap] = useState<WorldMapEntry | null>(null);
  const [removing, setRemoving] = useState(false);
  const [removeId, setRemoveId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [viewerSize, setViewerSize] = useState({ width: 0, height: 0 });
  const [reload, setReload] = useState(0);
  const offsetX = useSharedValue(0);
  const dragStartX = useSharedValue(0);
  const session = useContext(SessionContext);

  useEffect(() => {
    async function loadMaps() {
      const token = session?.token;

      //check if token exists
      if (!token) {
        return;
      }

      const url = `${process.env.EXPO_PUBLIC_API_URL}/maps`;

      //gets the maps
      const result = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await result.json();

      //validates the response
      if (!result.ok) {
        setError(data.message);
        return;
      }

      setMaps(data.maps);
      setReady(true);
    }
    loadMaps().catch(() =>
      setError("Could not load your maps. Reopen this screen to try again."),
    );
  }, [session?.token, reload]);

  async function pickMap() {
    if (!ready || busy) return;

    setBusy(true);
    setError("");
    try {
      const url = `${process.env.EXPO_PUBLIC_API_URL}/maps`;
      const token = session?.token;

      //checks if a token exists
      if (!token) {
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
      });
      if (result.canceled) return;

      const image = result.assets[0];
      const file = new File(image.uri);

      const formData = new FormData();

      formData.append("image", file);

      //post the formData to the backend
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }

      setReload(reload + 1);
    } catch {
      setError(
        "the upload file limit is 10MB or check your internet connection",
      );
    } finally {
      setBusy(false);
    }
  }

  async function removeMap(map: WorldMapEntry) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const url = `${process.env.EXPO_PUBLIC_API_URL}/maps`;
      const token = session?.token;

      //checks if a token exists
      if (!token) {
        return;
      }

      //deletes the map in database
      const result = await fetch(`${url}/${map.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await result.json();

      if (!result.ok) {
        setError(data.message);
        return;
      }

      const updated = maps.filter((entry) => entry.id !== map.id);

      setMaps(updated);
      setRemoveId(null);
      setRemoving(false);
    } catch {
      setError("Could not finish removing the map.");
    } finally {
      setBusy(false);
    }
  }

  let displayedMapSize = viewerSize;

  if (openMap && openMap.width > 0 && openMap.height > 0) {
    const scale = Math.max(
      viewerSize.width / openMap.width,
      viewerSize.height / openMap.height,
    );

    displayedMapSize = {
      width: openMap.width * scale,
      height: openMap.height * scale,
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
      <Header backFallback="/home">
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
            {maps.length > 0 && (
              <Pressable
                style={mapStyles.button}
                disabled={busy}
                onPress={() => {
                  setRemoveId(null);
                  setRemoving(!removing);
                }}
              >
                <Text style={mapStyles.buttonLabel}>
                  {removing ? "Done" : "Remove"}
                </Text>
              </Pressable>
            )}
          </View>
          {error !== "" && <Text style={mapStyles.error}>{error}</Text>}
          {removing && <Text>Choose a map to remove.</Text>}
          {maps.map((map, index) => (
            <View key={map.id}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${removing ? "Select" : "Open"} map ${index + 1}`}
                style={mapStyles.preview}
                disabled={busy}
                onPress={() => {
                  if (removing) {
                    setRemoveId(map.id);
                  } else {
                    offsetX.set(0);
                    setOpenMap(map);
                  }
                }}
              >
                <Image
                  style={mapStyles.image}
                  source={{ uri: map.uri }}
                  contentFit="cover"
                />
              </Pressable>
              {removeId === map.id && (
                <View style={mapStyles.confirmation}>
                  <Text>Remove this map?</Text>
                  <Pressable
                    style={mapStyles.button}
                    disabled={busy}
                    onPress={() => setRemoveId(null)}
                  >
                    <Text style={mapStyles.buttonLabel}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    style={[mapStyles.button, mapStyles.removeButton]}
                    disabled={busy}
                    onPress={() => removeMap(map)}
                  >
                    <Text style={mapStyles.removeLabel}>Remove</Text>
                  </Pressable>
                </View>
              )}
            </View>
          ))}
          {ready && !removing && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Add world map"
              style={[mapStyles.preview, mapStyles.addTile]}
              disabled={busy}
              onPress={pickMap}
            >
              <Text style={mapStyles.plus}>+</Text>
            </Pressable>
          )}
        </View>
      </PageScroll>
      <Footer />

      <Modal visible={openMap !== null} onRequestClose={() => setOpenMap(null)}>
        <SafeAreaProvider>
          <SafeAreaView style={layoutStyles.screen}>
            <View style={layoutStyles.screen}>
              <Pressable
                style={mapStyles.closeButton}
                onPress={() => setOpenMap(null)}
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
                {openMap && (
                  <GestureDetector gesture={pan}>
                    <Animated.View style={[displayedMapSize, panStyle]}>
                      <Image
                        draggable={false}
                        style={displayedMapSize}
                        source={{ uri: openMap.uri }}
                        contentFit="cover"
                      />
                    </Animated.View>
                  </GestureDetector>
                )}
              </GestureHandlerRootView>
            </View>
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </View>
  );
}
