import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ArrowLeft, Trash2 } from "lucide-react-native";

export function ChildDetailsHeader({ childName, onBack, onDelete }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBack} style={styles.iconButton}>
        <ArrowLeft size={24} color="#0F1C46" />
      </TouchableOpacity>
      <Text style={styles.title}>{childName}'s Profile</Text>
      <TouchableOpacity onPress={onDelete} style={styles.iconButton}>
        <Trash2 size={22} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  iconButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
});
