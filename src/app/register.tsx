import { Link } from "expo-router";
import { Text, View } from "react-native";

import FormField, { AuthButton } from "../components/formfield";
import { styles } from "../styles/auth";

export default function Register() {
  return (
    <View style={styles.screen}>
      <View style={styles.column}>
        <Text style={styles.title}> Register </Text>
      </View>
      <View style={[styles.column, styles.form]}>
        <FormField label="Email" placeholder="enter your email" />
        <FormField
          label="Password"
          placeholder="enter your password"
          secureTextEntry={true}
        />
        <FormField
          label="Confirm Password"
          placeholder="re-enter your password"
          secureTextEntry={true}
        />
        <View>
          <AuthButton label="Create Account" />
        </View>
      </View>
      <View style={styles.column}>
        <Text style={styles.footer}>
          if you already have an account{" "}
          <Link href="./login" style={styles.link}>
            {" "}
            log in{" "}
          </Link>
        </Text>
      </View>
    </View>
  );
}
