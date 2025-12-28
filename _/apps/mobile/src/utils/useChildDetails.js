import { useState } from "react";
import { Alert } from "react-native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useChildDetails(childId, router) {
  const queryClient = useQueryClient();
  const [isTaskModalVisible, setIsTaskModalVisible] = useState(false);
  const [isInviteModalVisible, setIsInviteModalVisible] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskReward, setTaskReward] = useState("15");
  const [isRecurrent, setIsRecurrent] = useState(false);

  const {
    data: child,
    isLoading: childLoading,
    error,
  } = useQuery({
    queryKey: ["child", childId],
    queryFn: async () => {
      const response = await fetch(`/api/children/${childId}`);
      if (!response.ok) throw new Error("Failed to fetch child details");
      return response.json();
    },
  });

  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ["tasks", childId],
    queryFn: async () => {
      const response = await fetch(`/api/tasks?child_id=${childId}`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/children/${childId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete child");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["children"] });
      router.back();
    },
  });

  const taskMutation = useMutation({
    mutationFn: async (taskData) => {
      const url = editingTask ? `/api/tasks/${editingTask.id}` : "/api/tasks";
      const method = editingTask ? "PATCH" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...taskData, child_id: childId }),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", childId] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (taskId) => {
      await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", childId] });
    },
  });

  const approveMutation = useMutation({
    mutationFn: async ({ completionId, status }) => {
      const response = await fetch("/api/tasks/completions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completion_id: completionId, status }),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["child", childId] });
      queryClient.invalidateQueries({ queryKey: ["tasks", childId] });
    },
  });

  const inviteMutation = useMutation({
    mutationFn: async (email) => {
      const response = await fetch("/api/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, childName: child.name, childId }),
      });
      if (!response.ok) throw new Error("Failed to send invitation");
      return response.json();
    },
    onSuccess: () => {
      Alert.alert("Success", "Invitation sent successfully!");
      setIsInviteModalVisible(false);
      setInviteEmail("");
    },
    onError: (error) => {
      Alert.alert("Error", error.message);
    },
  });

  const handleSaveTask = (shouldClose = true) => {
    if (!taskTitle.trim()) return;
    taskMutation.mutate(
      {
        title: taskTitle,
        minutes_reward: parseInt(taskReward),
        is_recurrent: isRecurrent,
      },
      {
        onSuccess: () => {
          if (shouldClose) {
            setTaskTitle("");
            setTaskReward("15");
            setIsRecurrent(false);
            setIsTaskModalVisible(false);
            setEditingTask(null);
          } else {
            setTaskTitle("");
            setTaskReward("15");
            setIsRecurrent(false);
          }
        },
      },
    );
  };

  const handleQuickAdd = (task) => {
    setTaskTitle(task.title);
    setTaskReward(task.minutes.toString());
    setIsRecurrent(true);
  };

  const handleDeleteChild = () => {
    Alert.alert("Delete Profile", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteMutation.mutate(),
      },
    ]);
  };

  const handleApprove = (completionId) => {
    approveMutation.mutate({ completionId, status: "approved" });
  };

  const handleReject = (completionId) => {
    approveMutation.mutate({ completionId, status: "rejected" });
  };

  const openTaskModal = () => {
    setEditingTask(null);
    setTaskTitle("");
    setTaskReward("15");
    setIsRecurrent(false);
    setIsTaskModalVisible(true);
  };

  return {
    child,
    tasks,
    childLoading,
    tasksLoading,
    error,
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
  };
}
