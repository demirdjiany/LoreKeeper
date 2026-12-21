import { useLocalSearchParams } from "expo-router";
import { SessionContext } from "@/context/session";
import { useContext, useEffect, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import Footer from "../components/footer";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles as formStyles } from "../styles/auth";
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
  const session = useContext(SessionContext);

  useEffect(() => {
    let open = true;

    async function loadLore() {
      if (!regionId || !locationId) {
        setError("Open a location from its region to edit the lore.");
        return;
      }

      const token = session?.token;

      //check if token exists
      if (!token) {
        return;
      }

      const url = `${process.env.EXPO_PUBLIC_API_URL}/locations/${locationId}`;

      //gets the locations detail
      const result = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await result.json();

      if (!open) return;

      //validates the response
      if (!result.ok) {
        setError(data.message);
        return;
      }

      //sets the lore
      if (data.location.lore === null) {
        setLore("");
      } else {
        setLore(data.location.lore);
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
  }, [storageKey, regionId, locationId, session?.token]);

  const canEdit = loadedKey === storageKey && buttonLabel !== "Saving…";

  async function saveLore() {
    setButtonLabel("Saving…");
    setError("");
    try {
      const token = session?.token;

      //checks if a token exists
      if (!token) {
        setButtonLabel("Save");
        setError("please log in again");
        return;
      }

      const url = `${process.env.EXPO_PUBLIC_API_URL}/locations`;

      //sends an update request to the backend
      const result = await fetch(`${url}/${locationId}/lore`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ lore }),
      });

      const data = await result.json();

      //validates the result
      if (!result.ok) {
        setButtonLabel("Save");
        setError(data.message);
        return;
      }

      setButtonLabel("Saved");
    } catch {
      setButtonLabel("Save");
      setError("Could not save lore. Try saving again.");
    }
  }

  return (
    <View style={detailStyles.screen}>
      <Header
        backFallback={
          regionId
            ? { pathname: "/region-folder", params: { id: regionId } }
            : "/location-storage"
        }
      />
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
