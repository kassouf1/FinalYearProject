import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import AppCard from "../../components/AppCard";
import PageHeader from "../../components/PageHeader";
import { COLORS } from "../../constants/colors";

function Row({
  icon,
  title,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <View style={styles.rowIcon}>
          <Ionicons name={icon} size={18} color={COLORS.primary} />
        </View>
        <Text style={styles.rowText}>{title}</Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
    </View>
  );
}

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <PageHeader
          title="Profile"
          subtitle="Manage your account, preferences, and saved looks."
        />

        <AppCard>
          <View style={styles.profileTop}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <Text style={styles.name}>Charbel Kassouf</Text>
            <Text style={styles.email}>Charbel@email.com</Text>
          </View>
        </AppCard>

        <View style={styles.menuSpace} />

        <AppCard>
          <Row icon="bag-handle-outline" title="My Orders" />
          <Row icon="camera-outline" title="Saved Looks" />
          <Row icon="heart-outline" title="Favorites" />
          <Row icon="settings-outline" title="Settings" />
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
  profileTop: {
    alignItems: "center",
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#EEE7FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.primary,
  },
  name: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: COLORS.gray,
  },
  menuSpace: {
    height: 16,
  },
  row: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F5F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  rowText: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.black,
  },
});
