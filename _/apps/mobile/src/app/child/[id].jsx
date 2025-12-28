import React from "react";
import {
  View,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  ArrowLeft,
  Trash2,
  Clock,
  CheckCircle2,
  XCircle,
  Mail,
} from "lucide-react-native";
import { TaskManagementModal } from "@/components/ChildView/TaskManagementModal/TaskManagementModal";
import { useChildDetails } from "@/utils/useChildDetails";

export default function ChildDetails() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const {
    child,
    tasks,
    childLoading,
    tasksLoading,
    isTaskModalVisible,
    isInviteModalVisible,
    inviteEmail,
    taskTitle,
    taskReward,
    isRecurrent,
    setIsTaskModalVisible,
    setIsInviteModalVisible,
    setInviteEmail,
    setTaskTitle,
    setTaskReward,
    setIsRecurrent,
    handleSaveTask,
    handleQuickAdd,
    handleDeleteChild,
    handleApprove,
    handleReject,
    openTaskModal,
    deleteTaskMutation,
    inviteMutation,
  } = useChildDetails(id, router);

  if (childLoading || tasksLoading) {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color="#8E6FFF" />
      </View>
    );
  }

  // Ensure we have a fallback for tasks
  const taskList = tasks || [];
  const pendingTasks = taskList.filter((t) => t.today_status === "pending");
  const activeTasks = taskList.filter((t) => t.is_active);

  const remaining = Math.max(
    (child?.daily_limit_minutes || 0) - (child?.minutes_used_today || 0),
    0,
  );

  // Calculate display value for Used Today (only 0 or positive)
  const usedTodayDisplay = Math.max(0, child?.minutes_used_today || 0);

  return (
    <View
      style={{ flex: 1, backgroundColor: "#F8F9FB", paddingTop: insets.top }}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color="#0F1C46" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{child.name}'s Profile</Text>
        <View style={{ flexDirection: "row", gap: 12 }}>
          <TouchableOpacity
            onPress={handleDeleteChild}
            style={styles.deleteButton}
          >
            <Trash2 size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 20 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Used Today</Text>
            <Text style={styles.statValue}>{usedTodayDisplay}m</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Remaining</Text>
            <Text
              style={[
                styles.statValue,
                remaining === 0 && styles.statValueEmpty,
              ]}
            >
              {remaining}m
            </Text>
          </View>
        </View>

        {/* Invite Banner */}
        <TouchableOpacity
          style={styles.inviteBanner}
          onPress={() => setIsInviteModalVisible(true)}
        >
          <Mail size={20} color="#8E6FFF" />
          <Text style={styles.inviteText}>
            Invite another parent to manage {child.name}'s profile
          </Text>
        </TouchableOpacity>

        {/* Pending Approvals */}
        {pendingTasks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pending Approvals</Text>
            {pendingTasks.map((task) => (
              <View
                key={task.completion_id || task.id}
                style={styles.pendingCard}
              >
                <View style={styles.pendingInfo}>
                  <Text style={styles.pendingTitle}>{task.title}</Text>
                  <Text style={styles.pendingReward}>
                    +{task.minutes_reward} min
                  </Text>
                </View>
                <View style={styles.pendingActions}>
                  <TouchableOpacity
                    onPress={() => handleApprove(task.completion_id)}
                    style={styles.approveButton}
                  >
                    <CheckCircle2 size={20} color="#10B981" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleReject(task.completion_id)}
                    style={styles.rejectButton}
                  >
                    <XCircle size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Tasks List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Tasks</Text>
            <TouchableOpacity
              onPress={openTaskModal}
              style={styles.manageButton}
            >
              <Text style={styles.manageButtonText}>Manage Tasks</Text>
            </TouchableOpacity>
          </View>
          {activeTasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskReward}>
                  +{task.minutes_reward} min
                </Text>
              </View>
              <View style={styles.taskBadge}>
                <Text style={styles.taskBadgeText}>
                  {task.is_recurrent ? "Daily" : "One-time"}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Invite Modal */}
      {isInviteModalVisible && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Invite Parent</Text>
            <Text style={styles.modalSubtitle}>
              Send an invitation to manage {child.name}'s profile
            </Text>
            {/* Add TextInput and buttons here if needed */}
            <TouchableOpacity
              onPress={() => setIsInviteModalVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <TaskManagementModal
        visible={isTaskModalVisible}
        childName={child.name}
        activeTasks={activeTasks}
        taskTitle={taskTitle}
        taskReward={taskReward}
        isRecurrent={isRecurrent}
        onTaskTitleChange={setTaskTitle}
        onTaskRewardChange={setTaskReward}
        onRecurrentChange={setIsRecurrent}
        onSaveTask={handleSaveTask}
        onDeleteTask={(taskId) => deleteTaskMutation.mutate(taskId)}
        onQuickAdd={handleQuickAdd}
        onClose={() => {
          setIsTaskModalVisible(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F9FB",
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
    flex: 1,
    textAlign: "center",
    marginLeft: 32, // Offset for back button to center title
  },
  deleteButton: {
    padding: 4,
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontFamily: "Urbanist_700Bold",
    color: "#8E6FFF",
  },
  statValueEmpty: {
    color: "#EF4444",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 12,
  },
  inviteBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F3FF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    gap: 12,
  },
  inviteText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  manageButton: {
    backgroundColor: "#8E6FFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  manageButtonText: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#FFFFFF",
  },
  pendingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF7ED",
    padding: 16,
    borderRadius: 16,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#F59E0B",
  },
  pendingInfo: {
    flex: 1,
  },
  pendingTitle: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  pendingReward: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#F59E0B",
    marginTop: 2,
  },
  pendingActions: {
    flexDirection: "row",
    gap: 8,
  },
  approveButton: {
    padding: 8,
  },
  rejectButton: {
    padding: 8,
  },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  taskReward: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
    marginTop: 2,
  },
  taskBadge: {
    backgroundColor: "#F5F3FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  taskBadgeText: {
    fontSize: 12,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
  },
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    width: "85%",
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
    marginBottom: 16,
  },
  closeButton: {
    backgroundColor: "#E5E7EB",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: 16,
    fontFamily: "Urbanist_600SemiBold",
    color: "#0F1C46",
  },
});
