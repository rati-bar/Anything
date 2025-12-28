import React from "react";
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { XCircle } from "lucide-react-native";
import { CurrentTasksList } from "./CurrentTasksList";
import { AddTaskForm } from "./AddTaskForm";
import { QuickAddTemplates } from "./QuickAddTemplates";

export function TaskManagementModal({
  visible,
  childName,
  activeTasks,
  taskTitle,
  taskReward,
  isRecurrent,
  onTaskTitleChange,
  onTaskRewardChange,
  onRecurrentChange,
  onSaveTask,
  onDeleteTask,
  onQuickAdd,
  onClose,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View
          style={[styles.modalContent, { height: "90%", paddingBottom: 0 }]}
        >
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Manage Tasks</Text>
              <Text style={styles.modalSubtitle}>
                Add or remove tasks for {childName}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeModalBtn}>
              <XCircle size={28} color="#8E90A3" />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
          >
            <CurrentTasksList tasks={activeTasks} onDeleteTask={onDeleteTask} />

            <View style={styles.divider} />

            <AddTaskForm
              taskTitle={taskTitle}
              taskReward={taskReward}
              isRecurrent={isRecurrent}
              onTaskTitleChange={onTaskTitleChange}
              onTaskRewardChange={onTaskRewardChange}
              onRecurrentChange={onRecurrentChange}
              onSaveTask={onSaveTask}
            />

            <View style={styles.divider} />

            <QuickAddTemplates onQuickAdd={onQuickAdd} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  modalSubtitle: {
    fontSize: 14,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
    marginTop: 4,
  },
  closeModalBtn: {
    padding: 4,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 20,
  },
});
