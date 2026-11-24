import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";

import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as formStyles } from "../styles/auth";
import { styles } from "../styles/home";

type Location = {
  id: string;
  name: string;
};

export default function RegionFolder() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const storageKey = `locations:${id}`;

  const [isLocationFormOpen, setLocationFormOpen] = useState(false);
  const [locationName, setLocationName] = useState("");
  const [locations, setLocations] = useState<Location[]>([]);

  function closeLocationForm() {
    setLocationFormOpen(false);
    setLocationName("");
  }

  useEffect(() => {
    async function loadLocations() {
      const storedLocations = await AsyncStorage.getItem(storageKey);
      setLocations(storedLocations ? JSON.parse(storedLocations) : []);
    }

    loadLocations().catch((error) => {
      console.warn("locations not found");
    });
  }, [storageKey]);

  async function addLocation() {
    const name = locationName.trim();

    if (name === "") {
      return;
    }

    const newLocation = { id: Date.now().toString(), name: name };
    const updatedLocations = [...locations, newLocation];
    await AsyncStorage.setItem(storageKey, JSON.stringify(updatedLocations));
    setLocations(updatedLocations);

    setLocationName("");
    setLocationFormOpen(false);
  }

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
          <View style={styles.folderGrid}>
            {locations.map((location) => (
              <Pressable
                key={location.id}
                style={[styles.folderTile, styles.regionTile]}
                onPress={() =>
                  router.push({
                    pathname: "/location-details",
                    params: {
                      regionId: id,
                      locationId: location.id,
                      name: location.name,
                    },
                  })
                }
              >
                <Text style={styles.regionTileTitle}>{location.name}</Text>
              </Pressable>
            ))}
            <Pressable
              accessibilityLabel="Add location"
              style={styles.folderTile}
              onPress={() => setLocationFormOpen(true)}
            >
              <Text style={styles.folderPlus}> + </Text>
            </Pressable>
          </View>
        </View>
      </PageScroll>

      <Modal
        transparent
        visible={isLocationFormOpen}
        onRequestClose={closeLocationForm}
      >
        <View style={styles.folderBackdrop}>
          <View style={styles.folderDialog}>
            <Text style={styles.dialogTitle}> Create Location </Text>
            <TextInput
              style={formStyles.input}
              placeholder="Enter location name"
              value={locationName}
              onChangeText={setLocationName}
            />
            <View style={styles.dialogActions}>
              <Pressable
                style={[formStyles.button, styles.dialogAction]}
                onPress={closeLocationForm}
              >
                <Text style={formStyles.buttonLabel}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[formStyles.button, styles.dialogAction]}
                disabled={!locationName.trim()}
                onPress={addLocation}
              >
                <Text style={formStyles.buttonLabel}>Create</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
