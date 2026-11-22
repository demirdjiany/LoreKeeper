import { Link } from "expo-router";
import { Text, View } from "react-native";

import FormField, { AuthButton } from "../components/formfield";
import { styles } from "../styles/auth";

export default function login() {
  return (
    <View style={styles.screen}>
      <View style={styles.column}>
        <Text style={styles.title}> Login </Text>
      </View>
      <View style={[styles.column, styles.form]}>
        <FormField label="Email" placeholder="enter your email" />
        <FormField label="Password" placeholder="enter your password" />
        <View>
          <AuthButton label="Login" />
        </View>
      </View>
      <View style={styles.column}>
        <Text style={styles.footer}>
          {" "}
          if you do not have an account{" "}
          <Link href="./register" style={styles.link}>
            {" "}
            create account{" "}
          </Link>
        </Text>
      </View>
    </View>
  );
}
