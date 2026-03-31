import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/colors";

type SectionTitleProps = {
  title: string;
  action?: string;
};

export default function SectionTitle({
  title,
  action = "See all",
}: SectionTitleProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.action}>{action}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.black,
  },
  action: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.primary,
  },
});
