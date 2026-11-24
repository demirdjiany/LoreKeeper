import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";

import Footer from "../components/footer";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as formStyles } from "../styles/auth";
import { styles } from "../styles/home";

type Folder = {
  id: string;
  name: string;
};

export default function LocationStorage() {
  const [isFolderFormOpen, setFolderFormOpen] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [folders, setFolders] = useState<Folder[]>([]);

  useEffect(() => {
    async function loadFolders() {
      const storedFolders = await AsyncStorage.getItem("folders");
      if (!storedFolders) {
        return;
      }

      setFolders(JSON.parse(storedFolders));
    }

    loadFolders().catch((error) => {
      console.warn("Could not load folders");
    });
  }, []);

  async function addFolder() {
    const name = folderName.trim();

    if (name === "") {
      return;
    }

    const newFolder = { id: Date.now().toString(), name: name };
    const updatedFolders = [...folders, newFolder];
    await AsyncStorage.setItem("folders", JSON.stringify(updatedFolders));
    setFolders(updatedFolders);

    setFolderName("");
    setFolderFormOpen(false);
  }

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
      <PageScroll>
        <View style={styles.regionsContent}>
          <Text style={styles.regionsTitle}> Regions </Text>
          <View style={styles.folderGrid}>
            {folders.map((folder) => (
              <Pressable
                key={folder.id}
                style={[styles.folderTile, styles.regionTile]}
                onPress={() =>
                  router.push({
                    pathname: "/region-folder",
                    params: { id: folder.id, name: folder.name },
                  })
                }
              >
                <Text style={styles.regionTileTitle}>{folder.name}</Text>
              </Pressable>
            ))}
            <Pressable
              style={styles.folderTile}
              onPress={() => setFolderFormOpen(true)}
            >
              <Text style={styles.folderPlus}> + </Text>
            </Pressable>
          </View>
        </View>
      </PageScroll>
      <Footer />

      <Modal
        transparent
        visible={isFolderFormOpen}
        onRequestClose={() => setFolderFormOpen(false)}
      >
        <View style={styles.folderBackdrop}>
          <View style={styles.folderDialog}>
            <Text style={styles.dialogTitle}> Create Folder </Text>
            <TextInput
              style={formStyles.input}
              placeholder="enter region name"
              value={folderName}
              onChangeText={setFolderName}
            />
            <View style={styles.dialogActions}>
              <Pressable
                style={[formStyles.button, styles.dialogAction]}
                onPress={() => setFolderFormOpen(false)}
              >
                <Text style={formStyles.buttonLabel}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[formStyles.button, styles.dialogAction]}
                onPress={addFolder}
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
