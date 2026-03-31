import { Ionicons } from "@expo/vector-icons";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import AppCard from "../../components/AppCard";
import PageHeader from "../../components/PageHeader";
import { COLORS } from "../../constants/colors";

export default function SearchScreen() {
  const suggestions = [
    "Oversized blazer",
    "White sneakers",
    "Beige coat",
    "Evening dress",
    "Black handbag",
    "Streetwear look",
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <PageHeader
          title="Search"
          subtitle="Look for brands, outfits, styles, and inspiration."
        />

        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={20}
            color={COLORS.gray}
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search clothes, brands, styles..."
            placeholderTextColor={COLORS.gray}
            style={styles.searchInput}
          />
        </View>

        <AppCard>
          <Text style={styles.sectionTitle}>Popular searches</Text>
          {suggestions.map((item) => (
            <View key={item} style={styles.row}>
              <Ionicons
                name="sparkles-outline"
                size={18}
                color={COLORS.primary}
              />
              <Text style={styles.rowText}>{item}</Text>
            </View>
          ))}
        </AppCard>
      </ScrollView>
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
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    paddingHorizontal: 14,
    marginBottom: 24,
    minHeight: 56,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.black,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.black,
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  rowText: {
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.gray,
    fontWeight: "500",
  },
});
