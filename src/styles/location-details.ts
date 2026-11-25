import { StyleSheet } from "react-native";

export const detailStyles = StyleSheet.create({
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
