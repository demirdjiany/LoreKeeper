import { Link } from "expo-router";
import { Pressable, Text, TextInput, View } from "react-native";

import { styles } from "../styles/auth";

export default function register() {
  return (
    <View style={styles.screen}>
      <View style={styles.column}>
        <Text style={styles.title}> Register </Text>
      </View>
      <View style={[styles.column, styles.form]}>
        <View style={styles.field}>
          <Text style={styles.label}> Email </Text>
          <TextInput style={styles.input} placeholder="enter your email" />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}> Password </Text>
          <TextInput style={styles.input} placeholder="enter your password" />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}> Confirm Password </Text>
          <TextInput
            style={styles.input}
            placeholder="re-enter your password"
          />
        </View>
        <View>
          <Pressable style={styles.button}>
            <Text style={styles.buttonLabel}> Create Account </Text>
          </Pressable>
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
