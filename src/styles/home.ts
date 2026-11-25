import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F1E6",
    paddingHorizontal: 8,
  },

  title: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    textAlign: "center",
    color: "#E9C985",
    fontFamily: "serif",
    fontSize: 20,
    letterSpacing: -0.8,
    fontWeight: "bold",
  },

  cards: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 520,
    paddingHorizontal: 8,
    paddingVertical: 20,
    gap: 16,
  },

  cardImage: {
    height: 140,
    justifyContent: "flex-end",
    padding: 16,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#292929",
  },

  cardPhoto: {
    opacity: 0.5,
  },

  cardTitle: {
    color: "#F6F1E6",
    fontFamily: "serif",
    fontSize: 24,
    fontWeight: "bold",
  },
});
