import { StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";
import AppInput from "../components/AppInput";
import { COLORS } from "../constants/colors";

export default function ForgotPasswordScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>SmartFashion</Text>

      <Text style={styles.title}>Forgot password?</Text>
      <Text style={styles.subtitle}>
        Enter your email and we’ll send you a reset link.
      </Text>

      <View style={styles.form}>
        <AppInput placeholder="Email address" />
        <AppButton title="Send Reset Link" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    paddingTop: 90,
  },
  logo: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.primary,
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.gray,
    marginBottom: 24,
  },
  form: {
    marginTop: 10,
  },
});
