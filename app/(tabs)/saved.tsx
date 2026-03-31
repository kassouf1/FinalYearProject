import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import AppCard from "../../components/AppCard";
import PageHeader from "../../components/PageHeader";
import { COLORS } from "../../constants/colors";

export default function SavedScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <PageHeader
          title="Saved"
          subtitle="Keep your favorite products and looks in one place."
        />

        <AppCard>
          <View style={styles.iconWrap}>
            <Ionicons name="heart-outline" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.cardTitle}>No saved items yet</Text>
          <Text style={styles.cardSubtitle}>
            Start saving products you love and they will appear here.
          </Text>
        </AppCard>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 42,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#EEE7FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    alignSelf: "center",
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 10,
    textAlign: "center",
  },
  cardSubtitle: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 22,
    textAlign: "center",
  },
});
