import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Mail, Plus } from "lucide-react-native";

export function InviteBanner({ childName, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.inviteBanner}>
      <Mail size={20} color="#8E6FFF" />
      <View style={{ flex: 1 }}>
        <Text style={styles.inviteBannerTitle}>Invite {childName}</Text>
        <Text style={styles.inviteBannerSubtitle}>
          Send an email invitation to join
        </Text>
      </View>
      <Plus size={20} color="#8E6FFF" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  inviteBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 20,
    marginBottom: 24,
    gap: 12,
    borderWidth: 1,
    borderColor: "#F5F3FF",
    shadowColor: "#8E6FFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  inviteBannerTitle: {
    fontSize: 15,
    fontFamily: "Urbanist_700Bold",
    color: "#0F1C46",
  },
  inviteBannerSubtitle: {
    fontSize: 12,
    fontFamily: "Urbanist_500Medium",
    color: "#8E90A3",
  },
});
