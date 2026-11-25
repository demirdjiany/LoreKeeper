import { StyleSheet } from "react-native";

export const detailStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F1E6",
    paddingHorizontal: 8,
  },

  regionsContent: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 20,
    gap: 16,
  },

  regionsTitle: {
    fontFamily: "serif",
    fontSize: 36,
    fontWeight: "bold",
    color: "#252B26",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  title: {
    flex: 1,
  },

  loreInput: {
    minHeight: 160,
    paddingVertical: 12,
    textAlignVertical: "top",
  },

  disabledButton: {
    opacity: 0.55,
  },
});
