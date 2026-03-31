import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";
import { COLORS } from "../constants/colors";

export default function WelcomeScreen() {
  return (
    <LinearGradient colors={["#F8F7F4", "#EEE7FF"]} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>SmartFashion</Text>
        <Text style={styles.title}>Discover your perfect look</Text>
        <Text style={styles.subtitle}>
          Try outfits, explore styles, and shop with confidence.
        </Text>
      </View>

      <View style={styles.footer}>
        <AppButton
          title="Get Started"
          onPress={() => router.push("/sign-in")}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 100,
    paddingBottom: 40,
  },
  content: {
    marginTop: 40,
  },
  logo: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.primary,
    marginBottom: 20,
  },
  title: {
    fontSize: 38,
    fontWeight: "800",
    color: COLORS.black,
    lineHeight: 46,
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray,
    lineHeight: 24,
    maxWidth: 300,
  },
  footer: {
    marginBottom: 20,
  },
});
