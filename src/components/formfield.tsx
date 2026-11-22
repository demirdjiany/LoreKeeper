import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "../styles/auth";

type FormFieldProps = {
  label: string;
  placeholder: string;
};

type AuthButtonProps = {
  label: string;
};

export default function FormField({ label, placeholder }: FormFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholder={placeholder} />
    </View>
  );
}

export function AuthButton({ label }: AuthButtonProps) {
  return (
    <Pressable style={styles.button}>
      <Text style={styles.buttonLabel}>{label}</Text>
    </Pressable>
  );
}
