import { StyleSheet } from "react-native";

export const mapStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F1E6",
    paddingHorizontal: 8,
  },

  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingBottom: 16,
    gap: 12,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 12,
    gap: 8,
  },

  title: {
    flexShrink: 1,
    color: "#252B26",
    fontFamily: "serif",
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "left",
  },

  button: {
    width: 72,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: "#254D3B",
  },

  buttonLabel: {
    color: "#E9C985",
    fontSize: 16,
    fontWeight: "bold",
  },

  preview: {
    width: "100%",
    aspectRatio: 1.7,
    flexShrink: 0,
    overflow: "hidden",
    backgroundColor: "#EFE8DA",
    borderColor: "#B38A48",
    borderWidth: 1,
    borderRadius: 12,
  },

  addTile: {
    alignItems: "center",
    justifyContent: "center",
  },

  plus: {
    includeFontPadding: false,
    textAlign: "center",
    fontSize: 40,
    fontWeight: "500",
    color: "#80643A",
  },

  confirmation: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
    paddingVertical: 8,
  },

  removeButton: {
    backgroundColor: "#913E35",
  },

  removeLabel: {
    color: "#F6F1E6",
    fontWeight: "bold",
  },

  error: {
    color: "#913E35",
  },

  closeButton: {
    position: "absolute",
    top: 16,
    left: 16,
    zIndex: 1,
    minHeight: 44,
    paddingHorizontal: 16,
    justifyContent: "center",
    backgroundColor: "#254D3B",
    borderRadius: 8,
  },

  gestureArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    flex: 1,
  },
});
