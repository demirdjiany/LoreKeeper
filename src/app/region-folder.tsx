import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { SessionContext } from "@/context/session";
import { useContext, useEffect, useState } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import EditButton from "@/components/edit-button";
import SearchBar from "@/components/search-bar";
import { nameSchema } from "@/validation/name";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as formStyles } from "../styles/auth";
import { styles as headerStyles } from "../styles/header";
import { styles } from "../styles/regions";

type Location = {
  id: string;
  name: string;
};

export default function RegionFolder() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();

  const [isLocationFormOpen, setLocationFormOpen] = useState(false);
  const [locationName, setLocationName] = useState("");
  const [locations, setLocations] = useState<Location[]>([]);
  const [searchValue, setSearchValue] = useState("");

  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState<Location | null>(null);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const session = useContext(SessionContext);

  function closeLocationForm() {
    setSelected(null);
    setConfirmRemove(false);
    setError("");
    setLocationFormOpen(false);
    setLocationName("");
  }

  useEffect(() => {
    async function loadLocations() {
      const token = session?.token;

      //check if token exists
      if (!token) {
        return;
      }

      const url = `${process.env.EXPO_PUBLIC_API_URL}/locations/region/${id}`;

      //gets the region folders locations
      const result = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await result.json();

      //validates the response
      if (!result.ok) {
        console.warn(data.message);
        return;
      }

      setLocations(data.locations);
    }

    loadLocations().catch((error) => {
      console.warn("locations not found");
    });
  }, [id, session?.token]);

  async function saveLocation() {
    if (busy) return;

    let name = locationName;
    if (!(selected && confirmRemove)) {
      const result = nameSchema.safeParse(name);
      if (!result.success) {
        setError(result.error.issues[0].message);
        return;
      }
      name = result.data;
    }

    setBusy(true);
    setError("");
    try {
      const token = session?.token;

      //checks if a token exists
      if (!token) {
        return;
      }

      const url = `${process.env.EXPO_PUBLIC_API_URL}/locations`;

      let updatedLocations: Location[];
      if (selected && confirmRemove) {
        //deletes location from the database
        const result = await fetch(`${url}/${selected.id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await result.json();
        //validate the result
        if (!result.ok) {
          setError(data.message);
          return;
        }

        updatedLocations = locations.filter(
          (location) => location.id !== selected.id,
        );
      } else if (selected) {
        //update the location
        const result = await fetch(`${url}/${selected.id}`, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name }),
        });

        const data = await result.json();

        //validates the result
        if (!result.ok) {
          setError(data.message);
          return;
        }

        updatedLocations = locations.map((location) =>
          location.id === selected.id ? { ...location, name } : location,
        );
      } else {
        // creating new locations
        const result = await fetch(url, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, regionId: id }),
        });

        const data = await result.json();

        //validates the response
        if (!result.ok) {
          setError(data.message);
          return;
        }

        //stores the updated location
        updatedLocations = [...locations, data.location];
      }

      setLocations(updatedLocations);
      if (selected && confirmRemove) {
        await AsyncStorage.removeItem(`lore:${id}:${selected.id}`);
      }
      closeLocationForm();
    } catch {
      setError("Could not finish saving. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const query = searchValue.trim().toLowerCase();

  const filteredLocations = locations.filter((location) => {
    return location.name.toLowerCase().includes(query);
  });

  return (
    <View style={styles.screen}>
      <Header backFallback="/location-storage">
        <Pressable onPress={() => router.dismissTo("/location-storage")}>
          <Text style={headerStyles.navButton}>Regions</Text>
        </Pressable>
      </Header>
      <PageScroll>
        <View style={styles.regionsContent}>
          <View style={styles.titleRow}>
            <Text style={[styles.regionsTitle, styles.title]}>
              {name || "Region"}
            </Text>
            <EditButton
              label={editing ? "Done" : "Edit"}
              onPress={() => setEditing(!editing)}
            />
          </View>
          <SearchBar
            text="locations"
            searchValue={searchValue}
            onChangeText={setSearchValue}
          />
          {query !== "" && filteredLocations.length === 0 && (
            <Text>No locations match your search.</Text>
          )}
          {query === "" && locations.length === 0 && (
            <Text>
              {editing
                ? "No locations yet. Tap Done, then + to add your first location."
                : "No locations yet. Tap + to add your first location."}
            </Text>
          )}
          {editing && filteredLocations.length > 0 && (
            <Text>Choose a location to rename or remove.</Text>
          )}
          <View style={styles.folderGrid}>
            {filteredLocations.map((location) => (
              <Pressable
                key={location.id}
                style={[styles.folderTile, styles.regionTile]}
                onPress={() => {
                  if (editing) {
                    setSelected(location);
                    setLocationName(location.name);
                    setLocationFormOpen(true);
                    return;
                  }
                  router.push({
                    pathname: "/location-details",
                    params: {
                      regionId: id,
                      locationId: location.id,
                      name: location.name,
                    },
                  });
                }}
              >
                <Text style={styles.regionTileTitle}>{location.name}</Text>
              </Pressable>
            ))}
            {!editing && (
              <Pressable
                accessibilityLabel="Add location"
                style={styles.folderTile}
                onPress={() => setLocationFormOpen(true)}
              >
                <Text style={styles.folderPlus}>+</Text>
              </Pressable>
            )}
          </View>
        </View>
      </PageScroll>

      <Modal
        transparent
        visible={isLocationFormOpen}
        onRequestClose={() => {
          if (!busy) closeLocationForm();
        }}
      >
        <SafeAreaProvider>
          <SafeAreaView style={styles.folderBackdrop}>
            <View style={styles.folderDialog}>
              <Text style={styles.dialogTitle}>
                {confirmRemove
                  ? "Remove location?"
                  : selected
                    ? "Rename Location"
                    : "Create Location"}
              </Text>
              {confirmRemove && selected ? (
                <Text style={styles.removeFolderMessage}>
                  Remove {selected.name} and its saved lore?
                </Text>
              ) : (
                <TextInput
                  style={formStyles.input}
                  placeholder="Enter location name"
                  value={locationName}
                  onChangeText={setLocationName}
                />
              )}
              {error !== "" && (
                <Text style={formStyles.errorText}>{error}</Text>
              )}
              <View style={styles.dialogActions}>
                <Pressable
                  style={[formStyles.button, styles.dialogAction]}
                  disabled={busy}
                  onPress={closeLocationForm}
                >
                  <Text style={formStyles.buttonLabel}>Cancel</Text>
                </Pressable>
                <Pressable
                  style={[
                    formStyles.button,
                    styles.dialogAction,
                    confirmRemove && styles.confirmRemoveButton,
                  ]}
                  disabled={busy}
                  onPress={saveLocation}
                >
                  <Text style={formStyles.buttonLabel}>
                    {confirmRemove ? "Remove" : selected ? "Rename" : "Create"}
                  </Text>
                </Pressable>
              </View>
              {selected && !confirmRemove && (
                <Pressable
                  style={[formStyles.button, styles.removeFolderOutline]}
                  disabled={busy}
                  onPress={() => setConfirmRemove(true)}
                >
                  <Text
                    style={[formStyles.buttonLabel, styles.removeFolderLabel]}
                  >
                    Remove location
                  </Text>
                </Pressable>
              )}
            </View>
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </View>
  );
}
