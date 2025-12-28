import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Sparkles } from "lucide-react-native";

const COMMON_TASKS = [
  { title: "Clean Room", minutes: 15 },
  { title: "Do Homework", minutes: 30 },
  { title: "Read for 20 mins", minutes: 20 },
  { title: "Brush Teeth", minutes: 5 },
  { title: "Help with Dishes", minutes: 15 },
  { title: "Walk the Dog", minutes: 20 },
  { title: "Practice Instrument", minutes: 20 },
  { title: "Eat Vegetables", minutes: 10 },
  { title: "Make Bed", minutes: 5 },
  { title: "Set Table", minutes: 5 },
  { title: "Feed Pets", minutes: 5 },
  { title: "Take out Trash", minutes: 10 },
  { title: "Fold Laundry", minutes: 15 },
  { title: "Vacuum Room", minutes: 15 },
];

export function QuickAddTemplates({ onQuickAdd }) {
  return (
    <View style={styles.quickAddSection}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          marginBottom: 12,
        }}
      >
        <Sparkles size={16} color="#8E6FFF" />
        <Text style={styles.quickAddTitle}>Quick Templates (Recurrent)</Text>
      </View>
      <View style={styles.quickAddGrid}>
        {COMMON_TASKS.map((task, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => onQuickAdd(task)}
            style={styles.quickAddButton}
          >
            <Text style={styles.quickAddButtonText}>{task.title}</Text>
            <Text style={styles.quickAddReward}>+{task.minutes}m</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  quickAddSection: {
    marginBottom: 20,
  },
  quickAddTitle: {
    fontSize: 14,
    fontFamily: "Urbanist_700Bold",
    color: "#8E6FFF",
  },
  quickAddGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  quickAddButton: {
    backgroundColor: "#F5F3FF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0D7FF",
    alignItems: "center",
  },
  quickAddButtonText: {
    fontSize: 13,
    fontFamily: "Urbanist_600SemiBold",
    color: "#0F1C46",
  },
  quickAddReward: {
    fontSize: 11,
    fontFamily: "Urbanist_700Bold",
    color: "#8E6FFF",
  },
});
