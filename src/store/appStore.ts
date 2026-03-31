import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ChildProfile {
  name: string;
  age: number;
  useUppercase: boolean;
}

export interface Progress {
  currentWorld: number;
  currentLesson: number;
  stickersEarned: number;
}

export interface AppState {
  hasCompletedOnboarding: boolean;
  childProfile: ChildProfile | null;
  progress: Progress;
  preferences: {
    audioEnabled: boolean;
    narratorSpeed: number; // 0.5 to 1.5
    voiceId: 'voice1' | 'voice2';
  };
  completeOnboarding: (profile: ChildProfile) => void;
  updateProgress: (newProgress: Partial<Progress>) => void;
  updatePreferences: (newPreferences: Partial<AppState['preferences']>) => void;
  resetProgress: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hasCompletedOnboarding: false,
      childProfile: null,
      progress: {
        currentWorld: 1,
        currentLesson: 1,
        stickersEarned: 0,
      },
      preferences: {
        audioEnabled: true,
        narratorSpeed: 1.0,
        voiceId: 'voice1',
      },
      completeOnboarding: (profile) =>
        set({ hasCompletedOnboarding: true, childProfile: profile }),
      updateProgress: (newProgress) =>
        set((state) => ({ progress: { ...state.progress, ...newProgress } })),
      updatePreferences: (newPreferences) =>
        set((state) => ({ preferences: { ...state.preferences, ...newPreferences } })),
      resetProgress: () =>
        set({
          hasCompletedOnboarding: false,
          childProfile: null,
          progress: { currentWorld: 1, currentLesson: 1, stickersEarned: 0 },
        }),
    }),
    {
      name: 'carobno-citanje-storage', // unique name
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
