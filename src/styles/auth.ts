import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  field: {
    gap: 4,
  },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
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
});
