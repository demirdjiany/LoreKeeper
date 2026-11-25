import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    backgroundColor: "#F6F1E6",
    paddingHorizontal: 24,
    paddingVertical: 24,
    justifyContent: "center",
  },

  column: {
    width: "100%",
    maxWidth: 360,
    alignSelf: "center",
  },

  title: {
    color: "#252B26",
    fontFamily: "serif",
    fontSize: 32,
    textAlign: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#B38A48",
  },

  form: {
    marginTop: 20,
    gap: 12,
  },

  errorText: {
    color: "#913E35",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },

  footer: {
    marginTop: 24,
    color: "#252B26",
    textAlign: "center",
  },

  link: {
    color: "#254D3B",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
