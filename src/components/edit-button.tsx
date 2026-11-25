import { AuthButton } from "./formfield";

type EditButtonProps = {
  label?: string;
  onPress: () => void;
};

export default function EditButton({ label = "Edit", onPress }: EditButtonProps) {
  return <AuthButton label={label} onPress={onPress} />;
}
