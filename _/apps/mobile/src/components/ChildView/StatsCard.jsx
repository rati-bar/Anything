import React from "react";
import { View, Text, StyleSheet } from "react-native";

export function StatsCard({ dailyLimit, minutesUsed }) {
  return (
    <View style={styles.statsCard}>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>Today's Limit</Text>
        <Text style={styles.statValue}>{dailyLimit}m</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>Used</Text>
        <Text style={styles.statValue}>{minutesUsed}m</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
  },
  statValue: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  statDivider: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 8,
  },
});
