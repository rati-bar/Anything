import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import {
  Plus,
  Users,
  Clock,
  ChevronRight,
  Shield,
  UserCircle,
} from "lucide-react-native";
import { Alert } from "react-native";
import { useProfileStore } from "../store/profileStore";
import ChildView from "../components/ChildView";

export default function Dashboard() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentProfile, setProfile } = useProfileStore();

  const {
    data: children,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["children"],
    queryFn: async () => {
      const response = await fetch("/api/children");
      if (!response.ok) throw new Error("Failed to fetch children");
      return response.json();
    },
  });

  if (currentProfile === "child") {
    return <ChildView />;
  }

  return (
    <View
      style={{ flex: 1, backgroundColor: "#F8F9FB", paddingTop: insets.top }}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Family Dashboard</Text>
          <Text style={styles.subtitle}>Manage screen time</Text>
        </View>
        <View style={{ flexDirection: "row", gap: 12 }}>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: "#F5F3FF" }]}
            onPress={() => {
              if (children?.length > 0) {
                Alert.alert(
                  "Switch Profile",
                  "Select a child to view their profile",
                  children
                    .map((c) => ({
                      text: c.name,
                      onPress: () => setProfile("child", c.id),
                    }))
                    .concat([{ text: "Cancel", style: "cancel" }]),
                );
              } else {
                Alert.alert(
                  "No Children",
                  "Add a child first to switch profiles.",
                );
              }
            }}
          >
            <UserCircle size={24} color="#8E6FFF" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/add-child")}
          >
            <Plus size={24} color="#FFFFFF" />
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
        <Text style={styles.sectionTitle}>Children Profiles</Text>

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color="#8E6FFF"
            style={{ marginTop: 40 }}
          />
        ) : error ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorText}>Could not load profiles</Text>
          </View>
        ) : children?.length === 0 ? (
          <View style={styles.emptyCard}>
            <Users size={48} color="#D1D5DB" />
            <Text style={styles.emptyText}>No children added yet</Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push("/add-child")}
            >
              <Text style={styles.emptyButtonText}>Add your first child</Text>
            </TouchableOpacity>
          </View>
        ) : (
          children?.map((child) => (
            <TouchableOpacity
              key={child.id}
              style={styles.childCard}
              onPress={() => router.push(`/child/${child.id}`)}
              onLongPress={() => {
                Alert.alert(
                  "Switch Profile",
                  `Switch to ${child.name}'s view?`,
                  [
                    { text: "Cancel", style: "cancel" },
                    {
                      text: "Switch",
                      onPress: () => setProfile("child", child.id),
                    },
                  ],
                );
              }}
            >
              <View style={styles.childInfo}>
                <View
                  style={[
                    styles.avatar,
                    { backgroundColor: child.avatar_color + "20" },
                  ]}
                >
                  <Text
                    style={[styles.avatarText, { color: child.avatar_color }]}
                  >
                    {child.name[0].toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.childName}>{child.name}</Text>
                  <View style={styles.statusRow}>
                    <Clock size={14} color="#8E90A3" />
                    <Text style={styles.statusText}>
                      {Math.max(
                        0,
                        (child.daily_limit_minutes || 0) -
                          (child.minutes_used_today || 0),
                      )}{" "}
                      min remaining
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.cardRight}>
                {child.minutes_used_today >= child.daily_limit_minutes && (
                  <Shield
                    size={16}
                    color="#EF4444"
                    style={{ marginRight: 8 }}
                  />
                )}
                <ChevronRight size={20} color="#D1D5DB" />
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  greeting: {
    fontSize: 24,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#8E6FFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#8E6FFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
    marginBottom: 16,
  },
  childCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  childInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F5F3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  avatarText: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#8E6FFF",
  },
  childName: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  statusText: {
    fontSize: 12,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
    marginLeft: 4,
  },
  emptyCard: {
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginTop: 20,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E90A3",
    marginTop: 16,
    marginBottom: 24,
  },
  emptyButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: "#F5F3FF",
    borderRadius: 12,
  },
  emptyButtonText: {
    fontSize: 14,
    fontFamily: "Urbanist_700Bold",
    color: "#8E6FFF",
  },
  errorCard: {
    padding: 20,
    backgroundColor: "#FEE2E2",
    borderRadius: 12,
    alignItems: "center",
  },
  errorText: {
    color: "#DC2626",
    fontFamily: "Urbanist_600SemiBold",
  },
  cardRight: {
    flexDirection: "row",
    alignItems: "center",
  },
});
