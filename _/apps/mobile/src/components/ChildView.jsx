import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  AppState,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useProfileStore } from "../store/profileStore";
import {
  Clock,
  CheckCircle2,
  Circle,
  Trophy,
  LogOut,
} from "lucide-react-native";

export default function ChildView() {
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const { selectedChildId, setProfile } = useProfileStore();
  const appState = useRef(AppState.currentState);
  const lastPing = useRef(Date.now());

  const { data: child, isLoading: childLoading } = useQuery({
    queryKey: ["child", selectedChildId],
    queryFn: async () => {
      const response = await fetch(`/api/children/${selectedChildId}`);
      return response.json();
    },
    refetchInterval: 30000, // Refetch every 30s to sync time
  });

  const { data: tasks, isLoading: tasksLoading } = useQuery({
    queryKey: ["tasks", selectedChildId],
    queryFn: async () => {
      const response = await fetch(`/api/tasks?child_id=${selectedChildId}`);
      const data = await response.json();
      // Ensure we always return an array, even on error
      return Array.isArray(data) ? data : [];
    },
  });

  const completeMutation = useMutation({
    mutationFn: async (taskId) => {
      const response = await fetch("/api/tasks/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task_id: taskId, child_id: selectedChildId }),
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", selectedChildId] });
    },
  });

  // Screen Time Tracking Logic
  useEffect(() => {
    const trackUsage = async () => {
      const now = Date.now();
      const elapsedMs = now - lastPing.current;
      const elapsedMinutes = Math.floor(elapsedMs / 60000);

      if (elapsedMinutes >= 1) {
        try {
          await fetch("/api/usage", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              child_id: selectedChildId,
              minutes: elapsedMinutes,
            }),
          });
          lastPing.current = now;
          queryClient.invalidateQueries({
            queryKey: ["child", selectedChildId],
          });
        } catch (e) {
          console.error("Failed to log usage", e);
        }
      }
    };

    const interval = setInterval(() => {
      if (appState.current === "active") {
        trackUsage();
      }
    }, 10000); // Check every 10s

    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === "active"
      ) {
        lastPing.current = Date.now();
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
      clearInterval(interval);
    };
  }, [selectedChildId]);

  if (childLoading || tasksLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#8E6FFF" />
      </View>
    );
  }

  const remaining = Math.max(
    (child?.daily_limit_minutes || 0) - (child?.minutes_used_today || 0),
    0,
  );

  return (
    <View
      style={{ flex: 1, backgroundColor: "#F5F3FF", paddingTop: insets.top }}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi, {child.name}! 👋</Text>
          <Text style={styles.subtitle}>Earn more time by doing tasks</Text>
        </View>
        <TouchableOpacity
          onPress={() => setProfile("parent")}
          style={styles.logoutButton}
        >
          <LogOut size={20} color="#8E90A3" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 20 },
        ]}
      >
        <View
          style={[styles.timerCard, remaining === 0 && styles.timerCardEmpty]}
        >
          <Clock size={48} color="#FFFFFF" />
          <Text style={styles.timerValue}>{remaining}m</Text>
          <Text style={styles.timerLabel}>
            {remaining === 0 ? "Time's Up!" : "Remaining Today"}
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Trophy size={20} color="#8E6FFF" />
          <Text style={styles.sectionTitle}>Your Tasks</Text>
        </View>

        {tasks?.map((task) => (
          <TouchableOpacity
            key={task.id}
            style={[
              styles.taskCard,
              task.today_status && styles.taskCardDisabled,
            ]}
            onPress={() =>
              !task.today_status && completeMutation.mutate(task.id)
            }
            disabled={!!task.today_status || completeMutation.isLoading}
          >
            <View style={styles.taskInfo}>
              <Text style={styles.taskTitle}>{task.title}</Text>
              <Text style={styles.taskReward}>+{task.minutes_reward} min</Text>
            </View>
            {task.today_status === "approved" ? (
              <CheckCircle2 size={24} color="#10B981" />
            ) : task.today_status === "pending" ? (
              <Clock size={24} color="#F59E0B" />
            ) : (
              <Circle size={24} color="#D1D5DB" />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 24,
  },
  greeting: { fontSize: 24, fontFamily: "Urbanist_700Bold", color: "#0F1C46" },
  subtitle: {
    fontSize: 14,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
  },
  logoutButton: { padding: 8 },
  content: { paddingHorizontal: 24 },
  timerCard: {
    backgroundColor: "#8E6FFF",
    borderRadius: 32,
    padding: 32,
    alignItems: "center",
    marginBottom: 32,
    shadowColor: "#8E6FFF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  timerValue: {
    fontSize: 48,
    fontFamily: "Urbanist_800ExtraBold",
    color: "#FFFFFF",
    marginTop: 12,
  },
  timerLabel: {
    fontSize: 16,
    fontFamily: "Urbanist_600SemiBold",
    color: "rgba(255,255,255,0.8)",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 20,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  taskCardDisabled: { opacity: 0.7 },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: 16, fontFamily: "Urbanist_700Bold", color: "#0F1C46" },
  taskReward: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
    marginTop: 4,
  },
  timerCardEmpty: {
    backgroundColor: "#EF4444",
    shadowColor: "#EF4444",
  },
});
