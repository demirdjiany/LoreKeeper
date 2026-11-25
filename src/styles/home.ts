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
    height: 54,
    flexDirection: "row",
    flexWrap: "nowrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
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
    aspectRatio: 1,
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
    color: "#E9C985",
    fontFamily: "serif",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },

  folderPlus: {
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
    color: "#E9C985",
    fontSize: 13,
    lineHeight: 20,
    fontWeight: "600",
    textAlign: "center",
  },
});
