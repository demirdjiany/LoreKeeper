import { Link } from "expo-router";
import { useContext, useState } from "react";
import { Text, View } from "react-native";
import { z } from "zod";

import { SessionContext } from "@/context/session";
import FormField, { AuthButton } from "../components/formfield";
import Header from "../components/header";
import PageScroll from "../components/page-scroll";
import { styles } from "../styles/login";

const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const session = useContext(SessionContext);

  async function handleLogin() {
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      setErrorMessage(result.error.issues[0].message);
      return;
    }

    if (!session) {
      setErrorMessage("Session unavailable. Please reopen the app");
      return;
    }

    try {
      const url = `${process.env.EXPO_PUBLIC_API_URL}/auth/login`;

      //sends the user login info to the backend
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

      await session.login(data.token, data.user);
    } catch {
      setErrorMessage("Could not save your login. Please try again");
    }
  }

  return (
    <>
      <Header backTo="/" insidePaddedScreen={false} />
      <PageScroll>
        <View style={styles.screen}>
          <View style={styles.column}>
            <Text style={styles.title}> Login </Text>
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
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true}
            />
            <View>
              <AuthButton label="Login" onPress={handleLogin} />
              {errorMessage !== "" && (
                <Text style={styles.errorText}>{errorMessage}</Text>
              )}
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
      </PageScroll>
    </>
  );
}
