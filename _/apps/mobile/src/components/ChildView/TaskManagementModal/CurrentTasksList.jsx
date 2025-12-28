import React from "react";
import { View, Text, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { Settings2, Repeat, Zap, Trash2 } from "lucide-react-native";

export function CurrentTasksList({ tasks, onDeleteTask }) {
  const handleDelete = (task) => {
    Alert.alert(
      "Remove Task",
      `Are you sure you want to remove "${task.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => onDeleteTask(task.id),
        },
      ],
    );
  };

  return (
    <View style={styles.manageSection}>
      <View style={styles.manageSectionHeader}>
        <Text style={styles.manageSectionTitle}>Current Active Tasks</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{tasks.length}</Text>
        </View>
      </View>

      {tasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Settings2 size={40} color="#E5E7EB" />
          <Text style={styles.emptyText}>No tasks added yet</Text>
        </View>
      ) : (
        <View style={styles.manageList}>
          {tasks.map((task) => (
            <View key={task.id} style={styles.manageTaskItem}>
              <View style={styles.taskIconContainer}>
                {task.is_recurrent ? (
                  <Repeat size={18} color="#8E6FFF" />
                ) : (
                  <Zap size={18} color="#F59E0B" />
                )}
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.manageTaskTitle}>{task.title}</Text>
                <Text style={styles.manageTaskReward}>
                  +{task.minutes_reward}m reward
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => handleDelete(task)}
                style={styles.deleteTaskBtn}
              >
                <Trash2 size={20} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  manageSection: {
    marginBottom: 24,
  },
  manageSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  manageSectionTitle: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  badge: {
    backgroundColor: "#F5F3FF",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: "Urbanist_700Bold",
    color: "#8E6FFF",
  },
  manageList: {
    gap: 10,
  },
  manageTaskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  taskIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F8F9FB",
    alignItems: "center",
    justifyContent: "center",
  },
  manageTaskTitle: {
    fontSize: 15,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  manageTaskReward: {
    fontSize: 13,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
    marginTop: 2,
  },
  deleteTaskBtn: {
    padding: 10,
    backgroundColor: "#FEF2F2",
    borderRadius: 12,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    backgroundColor: "#F8F9FB",
    borderRadius: 20,
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyText: {
    fontSize: 14,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
    marginTop: 8,
  },
});
