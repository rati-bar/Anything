import React from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useProfileStore = create(
  persist(
    (set) => ({
      currentProfile: "parent", // 'parent' or 'child'
      selectedChildId: null,
      setProfile: (profile, childId = null) =>
        set({ currentProfile: profile, selectedChildId: childId }),
    }),
    {
      name: "profile-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
