import { TextInput, View } from "react-native";
import { styles } from "../styles/auth";

type SearchBarProps = {
  text: string;
  searchValue: string;
  onChangeText: (value: string) => void;
};
export default function SearchBar({
  text,
  searchValue,
  onChangeText,
}: SearchBarProps) {
  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder={`Search ${text}`}
        value={searchValue}
        onChangeText={onChangeText}
      />
    </View>
  );
}
