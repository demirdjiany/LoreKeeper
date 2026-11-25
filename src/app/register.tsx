import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { z } from "zod";

import FormField, { AuthButton } from "../components/formfield";
import PageScroll from "../components/page-scroll";
import { styles } from "../styles/register";

const registerSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleRegister() {
    const result = registerSchema.safeParse({ email, password });
    if (!result.success) {
      setErrorMessage(result.error.issues[0].message);
      return;
    }

    if (result.data.password !== confirmPassword) {
      setErrorMessage("passwords don't match");
      return;
    }

    try {
      await AsyncStorage.setItem("profileEmail", result.data.email);
      setErrorMessage("");
      router.replace("/login");
    } catch {
      setErrorMessage("failed to register");
    }
  }

  return (
    <PageScroll>
      <View style={styles.screen}>
        <View style={styles.column}>
          <Text style={styles.title}> Register </Text>
        </View>
        <View style={[styles.column, styles.form]}>
          <FormField
            label="Email"
            placeholder="enter your email"
            value={email}
            onChangeText={setEmail}
          />
          <FormField
            label="Password"
            placeholder="enter your password"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />
          <FormField
            label="Confirm Password"
            placeholder="re-enter your password"
            secureTextEntry={true}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <View>
            <AuthButton label="Create Account" onPress={handleRegister} />
            {errorMessage !== "" && (
              <Text style={styles.errorText}>{errorMessage}</Text>
            )}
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
    </PageScroll>
  );
}
