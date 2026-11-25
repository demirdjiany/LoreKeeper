import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import Footer from "../components/footer";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as formStyles } from "../styles/auth";
import { styles as headerStyles } from "../styles/header";
import { detailStyles } from "../styles/location-details";

export default function LocationDetails() {
  const {
    regionId,
    locationId,
    name = "Location",
  } = useLocalSearchParams<{
    regionId: string;
    locationId: string;
    name: string;
  }>();

  const storageKey = `lore:${regionId}:${locationId}`;
  const [lore, setLore] = useState("");
  const [loadedKey, setLoadedKey] = useState("");
  const [buttonLabel, setButtonLabel] = useState("Save");
  const [error, setError] = useState("");

  useEffect(() => {
    let open = true;

    async function loadLore() {
      if (!regionId || !locationId) {
        setError("Open a location from its region to edit the lore.");
        return;
      }

      const storedLore = await AsyncStorage.getItem(storageKey);
      if (!open) return;

      if (storedLore === null) {
        setLore("");
      } else {
        setLore(storedLore);
      }
      setLoadedKey(storageKey);
      setButtonLabel("Save");
      setError("");
    }

    loadLore().catch(() => {
      if (open)
        setError("Could not load lore. Reopen this location to try again.");
    });

    return () => {
      open = false;
    };
  }, [storageKey, regionId, locationId]);

  const canEdit = loadedKey === storageKey && buttonLabel !== "Saving…";

  async function saveLore() {
    setButtonLabel("Saving…");
    setError("");
    try {
      await AsyncStorage.setItem(storageKey, lore);
      setButtonLabel("Saved");
    } catch {
      setButtonLabel("Save");
      setError("Could not save lore. Try saving again.");
    }
  }

  return (
    <View style={detailStyles.screen}>
      <Header>
        <Pressable onPress={() => router.back()}>
          <Text style={headerStyles.navButton}>Back</Text>
        </Pressable>
      </Header>
      <PageScroll>
        <View style={detailStyles.regionsContent}>
          <View style={detailStyles.titleRow}>
            <Text style={[detailStyles.regionsTitle, detailStyles.title]}>
              {name}
            </Text>
          </View>
          <View style={formStyles.field}>
            <TextInput
              accessibilityLabel="Lore"
              editable={canEdit}
              value={lore}
              onChangeText={(text) => {
                setLore(text);
                setButtonLabel("Save");
              }}
              multiline
              placeholder="Write this location’s lore"
              style={[formStyles.input, detailStyles.loreInput]}
            />
          </View>
          <Pressable
            disabled={!canEdit}
            onPress={saveLore}
            style={[formStyles.button, !canEdit && detailStyles.disabledButton]}
          >
            <Text style={formStyles.buttonLabel}>{buttonLabel}</Text>
          </Pressable>
          {error !== "" && <Text style={formStyles.errorText}>{error}</Text>}
        </View>
      </PageScroll>
      <Footer />
    </View>
  );
}
