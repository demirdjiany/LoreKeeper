import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import EditButton from "@/components/edit-button";
import SearchBar from "@/components/search-bar";
import { SessionContext } from "@/context/session";
import { nameSchema } from "@/validation/name";
import Footer from "../components/footer";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as formStyles } from "../styles/auth";
import { styles as headerStyles } from "../styles/header";
import { styles } from "../styles/regions";

type Folder = {
  id: string;
  name: string;
};

export default function LocationStorage() {
  const [isFolderFormOpen, setFolderFormOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [folders, setFolders] = useState<Folder[]>([]);
  const [searchValue, setSearchValue] = useState("");

  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState<Folder | null>(null);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const session = useContext(SessionContext);

  useEffect(() => {
    async function loadFolders() {
      const token = session?.token;

      //check if token exists
      if (!token) {
        return;
      }

      const url = `${process.env.EXPO_PUBLIC_API_URL}/regions`;

      //gets the authenticated users regions
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      //validates the response
      if (!response.ok) {
        console.warn(data.message);
        return;
      }

      setFolders(data.regions);
    }

    loadFolders().catch((error) => {
      console.warn("Could not load folders", error);
    });
  }, [session?.token]);

  function closeFolderForm() {
    setFolderFormOpen(false);
    setSelected(null);
    setFolderName("");
    setConfirmRemove(false);
    setError("");
  }

  async function saveFolder() {
    if (busy) return;

    let name = folderName;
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

      //checks if token exists
      if (!token) {
        return;
      }

      const url = `${process.env.EXPO_PUBLIC_API_URL}/regions`;
      let updatedFolders: Folder[];
      let keysToRemove: string[] = [];

      if (selected && confirmRemove) {
        //deletes region from the database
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

        const lorePrefix = `lore:${selected.id}:`;
        const keys = await AsyncStorage.getAllKeys();
        keysToRemove = keys.filter((key) => key.startsWith(lorePrefix));
        keysToRemove.push(`locations:${selected.id}`);
        updatedFolders = folders.filter((folder) => folder.id !== selected.id);
      } else if (selected) {
        //update the folder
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

        updatedFolders = folders.map((folder) => {
          if (folder.id === selected.id) {
            return { ...folder, name };
          }
          return folder;
        });
      } else {
        // creating new folders
        const result = await fetch(url, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name }),
        });

        const data = await result.json();

        //validates the response
        if (!result.ok) {
          setError(data.message);
          return;
        }

        //stores the updated folders
        updatedFolders = [...folders, data.region];
      }

      setFolders(updatedFolders);
      if (keysToRemove.length > 0) {
        await AsyncStorage.multiRemove(keysToRemove);
      }
      closeFolderForm();
    } catch {
      setError("Could not finish saving. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const query = searchValue.trim().toLowerCase();

  const filteredFolders = folders.filter((folder) => {
    return folder.name.toLowerCase().includes(query);
  });

  return (
    <View style={styles.screen}>
      <Header backFallback="/home">
        <Pressable onPress={() => router.dismissTo("/home")}>
          <Text style={headerStyles.navButton}>Home</Text>
        </Pressable>
        <Pressable onPress={() => router.dismissTo("/world-map")}>
          <Text style={headerStyles.navButton}>World Map</Text>
        </Pressable>
      </Header>
      <PageScroll>
        <View style={styles.regionsContent}>
          <View style={styles.titleRow}>
            <Text style={[styles.regionsTitle, styles.title]}>Regions</Text>
            <EditButton
              label={editing ? "Done" : "Edit"}
              onPress={() => setEditing(!editing)}
            />
          </View>
          <SearchBar
            text="regions"
            searchValue={searchValue}
            onChangeText={setSearchValue}
          />
          {query !== "" && filteredFolders.length === 0 && (
            <Text>No regions match your search.</Text>
          )}
          {query === "" && folders.length === 0 && (
            <Text>No regions yet. Tap + to create your first region</Text>
          )}
          {editing && <Text>Choose a region to rename or remove.</Text>}
          <View style={styles.folderGrid}>
            {filteredFolders.map((folder) => (
              <Pressable
                key={folder.id}
                style={[styles.folderTile, styles.regionTile]}
                onPress={() => {
                  if (editing) {
                    setSelected(folder);
                    setFolderName(folder.name);
                    setFolderFormOpen(true);
                    return;
                  }

                  router.push({
                    pathname: "/region-folder",
                    params: { id: folder.id, name: folder.name },
                  });
                }}
              >
                <Text style={styles.regionTileTitle}>{folder.name}</Text>
              </Pressable>
            ))}
            <Pressable
              style={styles.folderTile}
              onPress={() => setFolderFormOpen(true)}
            >
              <Text style={styles.folderPlus}>+</Text>
            </Pressable>
          </View>
        </View>
      </PageScroll>
      <Footer />

      <Modal
        transparent
        visible={isFolderFormOpen}
        onRequestClose={() => {
          if (!busy) closeFolderForm();
        }}
      >
        <SafeAreaProvider>
          <SafeAreaView style={styles.folderBackdrop}>
            <View style={styles.folderDialog}>
              <Text style={styles.dialogTitle}>
                {confirmRemove
                  ? "Remove Folder?"
                  : selected
                    ? "Rename Folder"
                    : "Create Folder"}
              </Text>
              {selected && confirmRemove ? (
                <Text style={styles.removeFolderMessage}>
                  Remove {selected.name} and all its locations and lore?
                </Text>
              ) : (
                <TextInput
                  editable={!busy}
                  style={formStyles.input}
                  placeholder="enter region name"
                  value={folderName}
                  onChangeText={setFolderName}
                />
              )}
              {error !== "" && (
                <Text style={formStyles.errorText}>{error}</Text>
              )}
              <View style={styles.dialogActions}>
                <Pressable
                  style={[formStyles.button, styles.dialogAction]}
                  disabled={busy}
                  onPress={closeFolderForm}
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
                  onPress={saveFolder}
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
                    Remove folder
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
