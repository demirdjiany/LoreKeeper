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

  field: {
    gap: 4,
  },

  label: {
    color: "#252B26",
    fontSize: 15,
    fontWeight: "600",
  },

  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#254D3B",
    borderRadius: 8,
    fontSize: 16,
    color: "#252B26",
  },

  button: {
    minHeight: 48,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#254D3B",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonLabel: {
    color: "#F6F1E6",
    fontSize: 16,
    fontWeight: "600",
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
