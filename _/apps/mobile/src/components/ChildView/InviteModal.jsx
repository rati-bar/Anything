import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { XCircle } from "lucide-react-native";

export function InviteModal({
  visible,
  childName,
  email,
  onEmailChange,
  onSend,
  onClose,
  isLoading,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Invite {childName}</Text>
            <TouchableOpacity onPress={onClose}>
              <XCircle size={24} color="#8E90A3" />
            </TouchableOpacity>
          </View>
          <Text style={styles.inputLabel}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="child@email.com"
            value={email}
            onChangeText={onEmailChange}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <View style={styles.modalButtons}>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.modalButton, styles.cancelButton]}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onSend}
              style={[styles.modalButton, styles.saveButton]}
              disabled={isLoading || !email.includes("@")}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.saveButtonText}>Send Invite</Text>
              )}
            </TouchableOpacity>
          </View>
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
  inputLabel: {
    fontSize: 14,
    fontFamily: "Urbanist_600SemiBold",
    color: "#8E90A3",
    marginTop: 16,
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
