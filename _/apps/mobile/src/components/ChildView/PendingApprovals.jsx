import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { CheckCircle2, XCircle } from "lucide-react-native";

export function PendingApprovals({ tasks, onApprove, onReject }) {
  if (!tasks || tasks.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Pending Approvals</Text>
      {tasks.map((task) => (
        <View key={task.id} style={styles.approvalCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.approvalTaskTitle}>{task.title}</Text>
            <Text style={styles.approvalTaskReward}>
              +{task.minutes_reward} min
            </Text>
          </View>
          <View style={styles.approvalActions}>
            <TouchableOpacity
              onPress={() => onApprove(task.completion_id)}
              style={[styles.approvalBtn, { backgroundColor: "#10B981" }]}
            >
              <CheckCircle2 size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onReject(task.completion_id)}
              style={[styles.approvalBtn, { backgroundColor: "#EF4444" }]}
            >
              <XCircle size={20} color="#FFFFFF" />
            </TouchableOpacity>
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
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
    marginBottom: 16,
    marginTop: 8,
  },
  approvalCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#F59E0B",
  },
  approvalTaskTitle: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  approvalTaskReward: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
  },
  approvalActions: {
    flexDirection: "row",
    gap: 8,
  },
  approvalBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
