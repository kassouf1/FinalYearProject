import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AppButton from "../components/AppButton";
import AppInput from "../components/AppInput";
import Screen from "../components/Screen";
import { COLORS } from "../constants/colors";
import { SignInFormData, signInSchema } from "../utils/validators";

export default function SignInScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      Alert.alert("Success", `Signed in with: ${data.email}`);
      router.replace("/(tabs)/home");
    } catch {
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  };

  return (
    <Screen>
      <View style={styles.topBadge}>
        <Text style={styles.badgeText}>SmartFashion</Text>
      </View>

      <View style={styles.header}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>
          Sign in to explore outfits, save your favorites, and try clothes
          before buying.
        </Text>
      </View>

      <View style={styles.card}>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="Email"
              icon="mail-outline"
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              label="Password"
              icon="lock-closed-outline"
              placeholder="Enter your password"
              secure
              autoCapitalize="none"
              autoCorrect={false}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.password?.message}
            />
          )}
        />

        <TouchableOpacity style={styles.forgotWrapper}>
          <Link href="/forgot-password" style={styles.forgotText}>
            Forgot password?
          </Link>
        </TouchableOpacity>

        <AppButton
          title="Sign In"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
        />
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>Don’t have an account? </Text>
        <Link href="/sign-up" style={styles.linkText}>
          Create one
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#EEE7FF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginTop: 14,
    marginBottom: 30,
  },
  badgeText: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 13,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.gray,
    maxWidth: 330,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    marginTop: 6,
  },
  forgotWrapper: {
    alignItems: "flex-end",
    marginTop: 2,
    marginBottom: 22,
  },
  forgotText: {
    color: COLORS.primary,
    fontWeight: "600",
    fontSize: 14,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 34,
    marginBottom: 10,
  },
  bottomText: {
    color: COLORS.gray,
    fontSize: 14,
  },
  linkText: {
    color: COLORS.primary,
    fontWeight: "700",
    fontSize: 14,
  },
});
