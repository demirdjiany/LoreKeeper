import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { z } from "zod";

import FormField, { AuthButton } from "../components/formfield";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles } from "../styles/register";

const registerSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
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
      const url = `${process.env.EXPO_PUBLIC_API_URL}/auth/register`;

      //sends the registered user data to the backend
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(result.data),
      });

      //waits for a response and checks if it's successful
      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.message);
        return;
      }

      setErrorMessage("");
      router.replace("/login");
    } catch {
      setErrorMessage("failed to register");
    }
  }

  return (
    <>
      <Header backTo="/" insidePaddedScreen={false} />
      <PageScroll>
        <View style={styles.screen}>
          <View style={styles.column}>
            <Text style={styles.title}> Register </Text>
          </View>
          <View style={[styles.column, styles.form]}>
            <FormField
              label="Email"
              icon="mail-outline"
              placeholder="enter your email"
              value={email}
              onChangeText={setEmail}
            />
            <FormField
              label="Password"
              icon="lock-closed-outline"
              placeholder="enter your password"
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />
            <FormField
              label="Confirm Password"
              icon="lock-closed-outline"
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
    </>
  );
}
