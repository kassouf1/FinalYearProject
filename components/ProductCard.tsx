import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

type ProductCardProps = {
  title: string;
  brand: string;
  price: string;
  colors: string[];
  onPress?: () => void;
};

export default function ProductCard({
  title,
  brand,
  price,
  colors,
  onPress,
}: ProductCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <LinearGradient
        colors={colors as [string, string]}
        style={styles.preview}
      >
        <View style={styles.favoriteButton}>
          <Ionicons name="heart-outline" size={18} color={COLORS.black} />
        </View>

        <View style={styles.previewBadge}>
          <Text style={styles.previewBadgeText}>Try On</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.brand}>{brand}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: COLORS.white,
    borderRadius: 22,
    overflow: "hidden",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  preview: {
    height: 150,
    padding: 12,
    justifyContent: "space-between",
  },
  favoriteButton: {
    alignSelf: "flex-end",
    backgroundColor: "rgba(255,255,255,0.85)",
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  previewBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  previewBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
  },
  content: {
    padding: 12,
  },
  brand: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.black,
    marginBottom: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.primary,
  },
});
