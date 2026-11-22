import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F1E6",
    paddingHorizontal: 8,
  },

  header: {
    backgroundColor: "#254D3B",
    marginHorizontal: -8,
    paddingHorizontal: 8,
    paddingTop: 16,
    flexDirection: "row",
    flexWrap: "nowrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#B38A48",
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

  footer: {
    backgroundColor: "#254D3B",
    marginHorizontal: -8,
    marginTop: "auto",
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#B38A48",
  },

  footerText: {
    color: "#E9C985",
    fontSize: 13,
    lineHeight: 18,
  },

  navButton: {
    minHeight: 44,
    paddingHorizontal: 4,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#254D3B",
    color: "#F6F1E6",
    fontSize: 13,
    lineHeight: 20,
    fontWeight: "600",
    textAlign: "center",
  },
});
