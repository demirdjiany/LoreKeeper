import { Link } from "expo-router";
import { Pressable, Text, TextInput, View } from "react-native";

import { styles } from "../styles/auth";

export default function login() {
  return (
    <View style={styles.screen}>
      <View style={styles.column}>
        <Text style={styles.title}> Login </Text>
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
        <View>
          <Pressable style={styles.button}>
            <Text style={styles.buttonLabel}> Login </Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.column}>
        <Text style={styles.footer}>
          {" "}
          if you do not have an account{" "}
          <Link href="./register" style={styles.link}> create account </Link>
        </Text>
      </View>
    </View>
  );
}
