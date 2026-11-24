import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    backgroundColor: "#F6F1E6",
    paddingHorizontal: 24,
    paddingTop: 24,
  },

  welcome: {
    justifyContent: "center",
    paddingBottom: 24,
  },

  welcomeActions: {
    gap: 12,
  },

  mainLink: {
    backgroundColor: "#254D3B",
    color: "#F6F1E6",
    textAlign: "center",
    padding: 14,
    borderRadius: 8,
    fontWeight: "600",
  },

  column: {
    width: "100%",
    maxWidth: 360,
    alignSelf: "center",
  },

  header: {
    alignItems: "center",
    gap: 4,
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#B38A48",
  },

  title: {
    color: "#252B26",
    fontFamily: "serif",
    fontSize: 48,
    fontWeight: "bold",
    paddingBottom: 12,
  },

  tagline: {
    color: "#252B26",
    fontSize: 16,
    fontStyle: "italic",
    opacity: 0.75,
    textAlign: "center",
  },
});
