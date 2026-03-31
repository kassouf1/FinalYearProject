import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import ProductCard from "../../components/ProductCard";
import SectionTitle from "../../components/SectionTitle";
import { COLORS } from "../../constants/colors";
import { categories, featuredProducts } from "../../constants/mock";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Hello, Charbel</Text>
            <Text style={styles.subtitle}>Find your next favorite outfit</Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>C</Text>
          </View>
        </View>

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

        <LinearGradient colors={["#111111", "#3B2C63"]} style={styles.heroCard}>
          <Text style={styles.heroTag}>NEW EXPERIENCE</Text>
          <Text style={styles.heroTitle}>
            Virtual Try-On,{"\n"}but smarter.
          </Text>
          <Text style={styles.heroSubtitle}>
            Upload your photo and preview looks before you buy.
          </Text>

          <View style={styles.heroButton}>
            <Text style={styles.heroButtonText}>Start Trying</Text>
          </View>
        </LinearGradient>

        <SectionTitle title="Categories" action="Browse" />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {categories.map((item, index) => (
            <View
              key={item}
              style={[styles.chip, index === 0 ? styles.activeChip : null]}
            >
              <Text
                style={[
                  styles.chipText,
                  index === 0 ? styles.activeChipText : null,
                ]}
              >
                {item}
              </Text>
            </View>
          ))}
        </ScrollView>

        <SectionTitle title="Featured" />

        <View style={styles.grid}>
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              brand={product.brand}
              price={product.price}
              colors={product.colors}
            />
          ))}
        </View>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 26,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.black,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 6,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#EEE7FF",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: COLORS.primary,
    fontWeight: "800",
    fontSize: 16,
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
  heroCard: {
    borderRadius: 28,
    padding: 22,
    marginBottom: 30,
  },
  heroTag: {
    color: "#C4B5FD",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 12,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 36,
    marginBottom: 12,
  },
  heroSubtitle: {
    color: "#E5E7EB",
    fontSize: 14,
    lineHeight: 22,
    maxWidth: 260,
    marginBottom: 20,
  },
  heroButton: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  heroButtonText: {
    color: COLORS.black,
    fontWeight: "700",
    fontSize: 13,
  },
  chipsRow: {
    paddingBottom: 22,
  },
  chip: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    marginRight: 10,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.black,
  },
  activeChipText: {
    color: COLORS.white,
  },
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginTop: 4,
  },
});
