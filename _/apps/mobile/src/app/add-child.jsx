import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  X,
  User,
  Clock,
  Plus,
  Trash2,
  Check,
  Sparkles,
  Edit2,
  RotateCcw,
  CheckCircle2,
} from "lucide-react-native";
import KeyboardAvoidingAnimatedView from "@/components/KeyboardAvoidingAnimatedView";

const INITIAL_PRESETS = [
  { title: "Clean Room", minutes_reward: 15 },
  { title: "Do Homework", minutes_reward: 30 },
  { title: "Read for 20 mins", minutes_reward: 20 },
  { title: "Brush Teeth", minutes_reward: 5 },
  { title: "Help with Dishes", minutes_reward: 15 },
  { title: "Walk the Dog", minutes_reward: 20 },
  { title: "Practice Instrument", minutes_reward: 20 },
  { title: "Eat Vegetables", minutes_reward: 10 },
  { title: "Make Bed", minutes_reward: 5 },
  { title: "Set Table", minutes_reward: 5 },
  { title: "Feed Pets", minutes_reward: 5 },
  { title: "Take out Trash", minutes_reward: 10 },
  { title: "Fold Laundry", minutes_reward: 15 },
  { title: "Vacuum Room", minutes_reward: 15 },
];

export default function AddChildModal() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [presets, setPresets] = useState(
    INITIAL_PRESETS.map((p) => ({ ...p, isSelected: false })),
  );
  const [customTasks, setCustomTasks] = useState([]);
  const [customTaskTitle, setCustomTaskTitle] = useState("");
  const [customTaskReward, setCustomTaskReward] = useState("15");
  const [editingPresetIndex, setEditingPresetIndex] = useState(null);
  const [editingCustomIndex, setEditingCustomIndex] = useState(null);

  const mutation = useMutation({
    mutationFn: async (newChild) => {
      const response = await fetch("/api/children", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newChild),
      });
      if (!response.ok) throw new Error("Failed to add child");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["children"] });
      router.back();
    },
  });

  const handleSave = () => {
    if (!name.trim()) return;
    const selectedPresets = presets
      .filter((p) => p.isSelected)
      .map((p) => ({ ...p, is_recurrent: true }));
    const allTasks = [...selectedPresets, ...customTasks];

    mutation.mutate({
      name: name.trim(),
      recurrentTasks: allTasks,
    });
  };

  const handlePresetToggle = (index) => {
    const newPresets = [...presets];
    newPresets[index].isSelected = !newPresets[index].isSelected;
    setPresets(newPresets);
  };

  const handlePresetEdit = (index) => {
    const preset = presets[index];
    setCustomTaskTitle(preset.title);
    setCustomTaskReward(preset.minutes_reward.toString());
    setEditingPresetIndex(index);
    setEditingCustomIndex(null);
  };

  const addOrUpdateTask = () => {
    if (!customTaskTitle.trim()) return;

    const reward = parseInt(customTaskReward) || 15;

    if (editingPresetIndex !== null) {
      const newPresets = [...presets];
      newPresets[editingPresetIndex] = {
        ...newPresets[editingPresetIndex],
        minutes_reward: reward,
        isSelected: true,
      };
      setPresets(newPresets);
      setEditingPresetIndex(null);
    } else if (editingCustomIndex !== null) {
      const newCustom = [...customTasks];
      newCustom[editingCustomIndex] = {
        title: customTaskTitle.trim(),
        minutes_reward: reward,
        is_recurrent: true,
      };
      setCustomTasks(newCustom);
      setEditingCustomIndex(null);
    } else {
      setCustomTasks([
        ...customTasks,
        {
          title: customTaskTitle.trim(),
          minutes_reward: reward,
          is_recurrent: true,
        },
      ]);
    }

    setCustomTaskTitle("");
    setCustomTaskReward("15");
  };

  const startEditingCustom = (index) => {
    const task = customTasks[index];
    setCustomTaskTitle(task.title);
    setCustomTaskReward(task.minutes_reward.toString());
    setEditingCustomIndex(index);
    setEditingPresetIndex(null);
  };

  const cancelEditing = () => {
    setEditingPresetIndex(null);
    setEditingCustomIndex(null);
    setCustomTaskTitle("");
    setCustomTaskReward("15");
  };

  const removeCustomTask = (index) => {
    if (editingCustomIndex === index) {
      cancelEditing();
    }
    setCustomTasks(customTasks.filter((_, i) => i !== index));
  };

  return (
    <KeyboardAvoidingAnimatedView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
    >
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.closeButton}
          >
            <X size={24} color="#0F1C46" />
          </TouchableOpacity>
          <Text style={styles.title}>Add Child</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Child's Name</Text>
            <View style={styles.inputWrapper}>
              <User size={20} color="#8E90A3" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter name"
                value={name}
                onChangeText={setName}
                placeholderTextColor="#D1D5DB"
              />
            </View>
          </View>

          <View style={styles.section}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                marginBottom: 4,
              }}
            >
              <Sparkles size={18} color="#8E6FFF" />
              <Text style={styles.sectionTitle}>Daily Recurrent Tasks</Text>
            </View>
            <Text style={styles.sectionSubtitle}>
              Tap to select, or use the edit icon to change reward minutes
            </Text>

            <View style={styles.presetContainer}>
              {presets.map((preset, index) => {
                return (
                  <TouchableOpacity
                    key={preset.title}
                    style={[
                      styles.presetChip,
                      preset.isSelected && styles.presetChipSelected,
                    ]}
                    onPress={() => handlePresetToggle(index)}
                  >
                    {preset.isSelected && (
                      <CheckCircle2
                        size={14}
                        color="#FFFFFF"
                        style={{ marginRight: 4 }}
                      />
                    )}
                    <Text
                      style={[
                        styles.presetText,
                        preset.isSelected && styles.presetTextSelected,
                      ]}
                    >
                      {preset.title} (+{preset.minutes_reward}m)
                    </Text>
                    <TouchableOpacity
                      onPress={(e) => {
                        e.stopPropagation();
                        handlePresetEdit(index);
                      }}
                      style={{ marginLeft: 6, padding: 2 }}
                    >
                      <Edit2
                        size={12}
                        color={preset.isSelected ? "#FFFFFF" : "#8E6FFF"}
                      />
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.divider} />

            <Text style={styles.label}>
              {editingPresetIndex !== null || editingCustomIndex !== null
                ? "Edit Task Details"
                : "Add Custom Task"}
            </Text>
            <View style={styles.customTaskForm}>
              <TextInput
                style={[
                  styles.input,
                  styles.customInput,
                  editingPresetIndex !== null && styles.inputDisabled,
                ]}
                placeholder="Task Title (e.g. Clean the garage)"
                value={customTaskTitle}
                onChangeText={setCustomTaskTitle}
                editable={editingPresetIndex === null}
              />
              <View style={{ flexDirection: "row", gap: 8, marginTop: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.label, { fontSize: 12, color: "#8E90A3" }]}
                  >
                    Reward Minutes
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      styles.rewardInput,
                      { width: "100%" },
                    ]}
                    placeholder="Min"
                    value={customTaskReward}
                    onChangeText={setCustomTaskReward}
                    keyboardType="number-pad"
                  />
                </View>
                <View
                  style={{
                    flex: 2,
                    flexDirection: "row",
                    gap: 8,
                    alignSelf: "flex-end",
                  }}
                >
                  {(editingPresetIndex !== null ||
                    editingCustomIndex !== null) && (
                    <TouchableOpacity
                      style={[styles.cancelEditButton, { height: 52 }]}
                      onPress={cancelEditing}
                    >
                      <RotateCcw size={18} color="#8E90A3" />
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={[
                      styles.addAnotherButton,
                      { flex: 1, height: 52 },
                      (editingPresetIndex !== null ||
                        editingCustomIndex !== null) &&
                        styles.updateButton,
                    ]}
                    onPress={addOrUpdateTask}
                  >
                    <Plus
                      size={18}
                      color={
                        editingPresetIndex !== null ||
                        editingCustomIndex !== null
                          ? "#FFFFFF"
                          : "#8E6FFF"
                      }
                    />
                    <Text
                      style={[
                        styles.addAnotherText,
                        (editingPresetIndex !== null ||
                          editingCustomIndex !== null) && { color: "#FFFFFF" },
                      ]}
                    >
                      {editingPresetIndex !== null ||
                      editingCustomIndex !== null
                        ? "Update Task"
                        : "Add to List"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {customTasks.length > 0 && (
              <View style={styles.taskList}>
                <Text style={styles.taskListTitle}>
                  Custom Tasks ({customTasks.length})
                </Text>
                {customTasks.map((task, index) => (
                  <View
                    key={index}
                    style={[
                      styles.taskItem,
                      editingCustomIndex === index && styles.taskItemEditing,
                    ]}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.taskItemText}>{task.title}</Text>
                      <Text style={styles.taskItemReward}>
                        +{task.minutes_reward}m reward
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", gap: 12 }}>
                      <TouchableOpacity
                        onPress={() => startEditingCustom(index)}
                      >
                        <Edit2 size={18} color="#8E90A3" />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => removeCustomTask(index)}>
                        <Trash2 size={18} color="#EF4444" />
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[
              styles.saveButton,
              !name.trim() && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={mutation.isLoading || !name.trim()}
          >
            {mutation.isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>Create Profile</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingAnimatedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  closeButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  content: {
    padding: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#0F1C46",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FB",
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 52,
    fontSize: 16,
    fontFamily: "Urbanist_500Medium",
    color: "#0F1C46",
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
    marginBottom: 16,
  },
  presetContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  presetChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F3FF",
    borderWidth: 1,
    borderColor: "#E0D7FF",
  },
  presetText: {
    fontSize: 13,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
  },
  customTaskForm: {
    marginBottom: 16,
  },
  customInput: {
    backgroundColor: "#F8F9FB",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  rewardInput: {
    width: 80,
    backgroundColor: "#F8F9FB",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  addAnotherButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F3FF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0D7FF",
    gap: 8,
  },
  updateButton: {
    backgroundColor: "#8E6FFF",
    borderColor: "#8E6FFF",
  },
  cancelEditButton: {
    width: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
  },
  addAnotherText: {
    color: "#8E6FFF",
    fontFamily: "Urbanist_700Bold",
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0F0F0",
    marginVertical: 24,
  },
  taskList: {
    backgroundColor: "#F8F9FB",
    borderRadius: 20,
    padding: 16,
    marginTop: 8,
  },
  taskListTitle: {
    fontSize: 13,
    fontFamily: "Urbanist_700Bold",
    color: "#8E90A3",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  taskItemEditing: {
    backgroundColor: "#F5F3FF",
    marginHorizontal: -8,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  taskItemText: {
    fontSize: 15,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  taskItemReward: {
    fontSize: 13,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E6FFF",
    marginTop: 2,
  },
  saveButton: {
    backgroundColor: "#8E6FFF",
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    shadowColor: "#8E6FFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonDisabled: {
    backgroundColor: "#D1D5DB",
    shadowOpacity: 0,
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: "Urbanist_700Bold",
    color: "#FFFFFF",
  },
  presetChipSelected: {
    backgroundColor: "#8E6FFF",
    borderColor: "#8E6FFF",
  },
  presetTextSelected: {
    color: "#FFFFFF",
  },
  inputDisabled: {
    backgroundColor: "#F3F4F6",
    color: "#9CA3AF",
  },
});
