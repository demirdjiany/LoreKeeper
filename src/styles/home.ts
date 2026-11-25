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
    marginHorizontal: 60,
    textAlign: "center",
    color: "#E9C985",
    fontFamily: "serif",
    fontSize: 20,
    letterSpacing: -0.8,
    fontWeight: "bold",
  },

  cardScroll: {
    marginHorizontal: -8,
  },

  cards: {
    flexGrow: 1,
    padding: 16,
    gap: 16,
  },

  card: {
    flex: 1,
  },

  cardImage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#B38A48",
    padding: 16,
    overflow: "hidden",
    backgroundColor: "#292929",
  },

  cardPhoto: {
    opacity: 0.5,
  },

  cardTitle: {
    includeFontPadding: false,
    textAlign: "center",
    color: "#F6F1E6",
    fontFamily: "serif",
    fontSize: 24,
    fontWeight: "bold",
  },
});
