import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "../styles/auth";

type FormFieldProps = {
  label: string;
  icon?: "mail-outline" | "lock-closed-outline";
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
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
}: FormFieldProps) {
  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        {icon && (
          <Ionicons name={icon} size={18} color={styles.label.color} accessible={false} />
        )}
        <Text style={styles.label}>{label}</Text>
      </View>
      <TextInput
        style={styles.input}
        accessibilityLabel={label}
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
