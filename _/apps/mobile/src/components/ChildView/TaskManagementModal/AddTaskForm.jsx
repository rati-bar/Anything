import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Repeat, Zap } from "lucide-react-native";

export function AddTaskForm({
  taskTitle,
  taskReward,
  isRecurrent,
  onTaskTitleChange,
  onTaskRewardChange,
  onRecurrentChange,
  onSaveTask,
}) {
  return (
    <View style={styles.manageSection}>
      <Text style={styles.manageSectionTitle}>Add New Task</Text>

      <View style={styles.typeToggleContainer}>
        <TouchableOpacity
          onPress={() => onRecurrentChange(true)}
          style={[styles.typeToggle, isRecurrent && styles.typeToggleActive]}
        >
          <Repeat size={16} color={isRecurrent ? "#FFFFFF" : "#8E90A3"} />
          <Text
            style={[
              styles.typeToggleText,
              isRecurrent && styles.typeToggleTextActive,
            ]}
          >
            Daily Recurrent
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onRecurrentChange(false)}
          style={[styles.typeToggle, !isRecurrent && styles.typeToggleActive]}
        >
          <Zap size={16} color={!isRecurrent ? "#FFFFFF" : "#8E90A3"} />
          <Text
            style={[
              styles.typeToggleText,
              !isRecurrent && styles.typeToggleTextActive,
            ]}
          >
            One-time Task
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Task Title</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Clean the garage"
          value={taskTitle}
          onChangeText={onTaskTitleChange}
          placeholderTextColor="#D1D5DB"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Reward Minutes</Text>
        <TextInput
          style={styles.input}
          placeholder="Minutes"
          value={taskReward}
          onChangeText={onTaskRewardChange}
          keyboardType="numeric"
          placeholderTextColor="#D1D5DB"
        />
      </View>

      <View style={styles.modalButtons}>
        <TouchableOpacity
          onPress={() => onSaveTask(false)}
          style={[styles.modalButton, styles.cancelButton]}
        >
          <Text style={styles.cancelButtonText}>Add & Keep Open</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onSaveTask(true)}
          style={[styles.modalButton, styles.saveButton]}
        >
          <Text style={styles.saveButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  manageSection: {
    marginBottom: 24,
  },
  manageSectionTitle: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  typeToggleContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
    marginTop: 16,
  },
  typeToggle: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  typeToggleActive: {
    backgroundColor: "#8E6FFF",
    borderColor: "#8E6FFF",
    shadowColor: "#8E6FFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  typeToggleText: {
    fontSize: 14,
    fontFamily: "Urbanist_700Bold",
    color: "#8E90A3",
  },
  typeToggleTextActive: {
    color: "#FFFFFF",
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E90A3",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F8F9FB",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: "Urbanist_500Medium",
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  modalButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  saveButton: { backgroundColor: "#8E6FFF" },
  saveButtonText: { color: "#FFFFFF", fontFamily: "Urbanist_700Bold" },
  cancelButton: { backgroundColor: "#F3F4F6" },
  cancelButtonText: { color: "#4B5563", fontFamily: "Urbanist_700Bold" },
});
