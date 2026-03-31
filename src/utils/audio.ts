import * as Speech from 'expo-speech';
import { useAppStore } from '../store/appStore';

export const speakText = async (text: string, forceLanguage = 'hr-HR') => {
  const { preferences } = useAppStore.getState();

  if (!preferences.audioEnabled) return;

  // In the future, we will check if an actual audio file exists in src/assets/audio/voiceX
  // For MVP/Placeholder, we use expo-speech
  try {
    const isSpeaking = await Speech.isSpeakingAsync();
    if (isSpeaking) {
      await Speech.stop();
    }

    Speech.speak(text, {
      language: forceLanguage,
      rate: preferences.narratorSpeed,
      pitch: 1.1, // slightly higher pitch for child-friendly tone
    });
  } catch (error) {
    console.warn('TTS error:', error);
  }
};
