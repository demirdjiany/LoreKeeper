import { Link } from "expo-router";
import { Text, View } from "react-native";
import PageScroll from "../components/page-scroll";
import { styles } from "../styles/welcome";

export default function Index() {
  return (
    <PageScroll>
      <View style={[styles.screen, styles.welcome]}>
        <View style={[styles.column, styles.header]}>
          <Text style={styles.title}>Lorekeeper</Text>
          <Text style={styles.tagline}>
            A personal atlas for your fantasy world.
          </Text>
        </View>

        <View style={[styles.column, styles.welcomeActions]}>
          <Link href="./register" style={styles.mainLink}>
            Register
          </Link>
          <Link href="./login" style={styles.mainLink}>
            Log in
          </Link>
        </View>
      </View>
    </PageScroll>
  );
}
