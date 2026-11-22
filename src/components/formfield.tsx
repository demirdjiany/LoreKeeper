import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "../styles/auth";

type FormFieldProps = {
  label: string;
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
};

type AuthButtonProps = {
  label: string;
  onPress?: () => void;
};

export default function FormField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
}: FormFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

export function AuthButton({ label, onPress }: AuthButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonLabel}>{label}</Text>
    </Pressable>
  );
}
