import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Settings2, Repeat, Zap } from "lucide-react-native";

export function TasksList({ tasks, onManageTasks }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Tasks</Text>
        <TouchableOpacity
          onPress={onManageTasks}
          style={styles.manageTasksButton}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Settings2 size={18} color="#8E6FFF" />
            <Text style={{ color: "#8E6FFF", fontFamily: "Urbanist_700Bold" }}>
              Manage Tasks
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      {tasks.map((task) => (
        <View key={task.id} style={styles.taskItem}>
          <View style={{ flex: 1 }}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
            >
              {task.is_recurrent ? (
                <Repeat size={14} color="#8E6FFF" />
              ) : (
                <Zap size={14} color="#F59E0B" />
              )}
              <Text style={styles.taskTitle}>{task.title}</Text>
              {task.is_recurrent && (
                <View
                  style={{
                    backgroundColor: "#F5F3FF",
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    borderRadius: 4,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 10,
                      color: "#8E6FFF",
                      fontFamily: "Urbanist_700Bold",
                    }}
                  >
                    DAILY
                  </Text>
                </View>
              )}
            </View>
            <Text style={styles.taskReward}>
              {task.minutes_reward} min reward
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
    marginBottom: 16,
    marginTop: 8,
  },
  manageTasksButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#F5F3FF",
    borderWidth: 1,
    borderColor: "#E0D7FF",
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 15,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  taskReward: {
    fontSize: 13,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
    marginTop: 2,
  },
});
