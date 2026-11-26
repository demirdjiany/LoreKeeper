import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  header: {
    backgroundColor: "#254D3B",
    paddingHorizontal: 8,
    height: 54,
    flexDirection: "row",
    flexWrap: "nowrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#B38A48",
  },

  insidePaddedScreen: {
    marginHorizontal: -8,
  },

  leftAction: {
    position: "absolute",
    left: 0,
    marginLeft: 24,
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  rightAction: {
    position: "absolute",
    right: 8,
  },

  navButton: {
    minHeight: 44,
    paddingHorizontal: 4,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#254D3B",
    color: "#E9C985",
    fontSize: 13,
    lineHeight: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});
