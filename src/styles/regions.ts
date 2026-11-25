import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F6F1E6",
    paddingHorizontal: 8,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  title: {
    flex: 1,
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

  folderGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: "4%",
    rowGap: 12,
  },

  folderTile: {
    width: "48%",
    minHeight: 110,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#B38A48",
    backgroundColor: "#EFE8DA",
  },

  regionTile: {
    padding: 12,
    backgroundColor: "#254D3B",
  },

  regionTileTitle: {
    flex: 1,
    includeFontPadding: false,
    color: "#E9C985",
    fontFamily: "serif",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },

  folderPlus: {
    includeFontPadding: false,
    textAlign: "center",
    fontSize: 40,
    fontWeight: "500",
    color: "#80643A",
  },

  folderBackdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "rgba(18, 25, 20, 0.38)",
  },

  folderDialog: {
    width: "100%",
    maxWidth: 360,
    padding: 24,
    gap: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#B38A48",
    backgroundColor: "#F6F1E6",
  },

  dialogTitle: {
    color: "#252B26",
    fontFamily: "serif",
    fontSize: 26,
    textAlign: "center",
  },

  removeFolderOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#913E35",
  },

  removeFolderLabel: {
    color: "#913E35",
  },

  confirmRemoveButton: {
    backgroundColor: "#913E35",
  },

  removeFolderMessage: {
    color: "#252B26",
    fontSize: 16,
    lineHeight: 24,
  },

  dialogActions: {
    flexDirection: "row",
    gap: 12,
  },

  dialogAction: {
    flex: 1,
  },
});
