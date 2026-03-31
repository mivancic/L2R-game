import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS
} from 'react-native-reanimated';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { COLORS, SIZES } from '../../utils/theme';
import { speakText } from '../../utils/audio';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'BuildSyllable'>;
};

import { useAppStore } from '../../store/appStore';
import { generateLessonData } from '../../data/lessons';

export const BuildSyllable = ({ navigation }: Props) => {
  const { progress } = useAppStore();
  const LESSON_DATA = generateLessonData(progress.currentLesson, 'BuildSyllable') as any;
  const [isSuccess, setIsSuccess] = useState(false);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  // Starting positions
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  useEffect(() => {
    speakText(LESSON_DATA.instruction);
  }, []);

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateX.value = startX.value + event.translationX;
      translateY.value = startY.value + event.translationY;
    })
    .onEnd((event) => {
      // Very simple hit detection for "snap" area
      // Let's assume the drop zone is somewhere around X: 150, Y: 0 relative to start
      // Distance calculation logic
      const targetX = 120; // Rough distance between the two boxes in our layout
      const targetY = 0;
      const distanceX = Math.abs(translateX.value - targetX);
      const distanceY = Math.abs(translateY.value - targetY);

      if (distanceX < 60 && distanceY < 60) {
        // Snap to place
        translateX.value = withSpring(targetX);
        translateY.value = withSpring(targetY);
        runOnJS(handleSuccess)();
      } else {
        // Return to start
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  const handleSuccess = () => {
    setIsSuccess(true);
    speakText(LESSON_DATA.target); // Pronounce combined syllable
    speakText('Bravo!');
    setTimeout(() => {
      navigation.replace('RewardScreen');
    }, 2000);
  };

  const playConsonant = () => { if (!isSuccess) speakText(LESSON_DATA.consonant); };
  const playVowel = () => { if (!isSuccess) speakText(LESSON_DATA.vowel); };

  // Need to extract the inner game logic into a separate component so that
  // hooks are not called conditionally. Let's keep it simple for now without breaking hooks rules.
  // ... Wait, panGesture is defined at the top level and runOnJS needs it.
  // Instead of passing a function to runOnJS, we pass the extracted handleSuccess.
  // Also we must wrap handleSuccess with runOnJS if it modifies state.
  // React requires runOnJS to be passed a worklet or function.
  // `handleSuccess` is already a JS function, so runOnJS(handleSuccess)() is correct.

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.instructionText}>{LESSON_DATA.instruction}</Text>

        <View style={styles.gameArea}>
          {/* Static drop zone for vowel */}
          <View style={[styles.box, styles.dropZone, isSuccess && styles.successZone]}>
             <TouchableOpacity onPress={playVowel} style={[StyleSheet.absoluteFillObject, {justifyContent: "center", alignItems: "center"}]}>
                <Text style={styles.letterText}>{LESSON_DATA.vowel}</Text>
             </TouchableOpacity>
          </View>

          {/* Draggable Consonant */}
          <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.box, styles.draggableBox, animatedStyle]}>
              <TouchableOpacity onPress={playConsonant} style={[StyleSheet.absoluteFillObject, {justifyContent: "center", alignItems: "center"}]} disabled={isSuccess}>
                  <Text style={styles.letterText}>{LESSON_DATA.consonant}</Text>
              </TouchableOpacity>
            </Animated.View>
          </GestureDetector>
        </View>

      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    paddingTop: 80,
  },
  instructionText: {
    fontSize: SIZES.h2,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 100,
    textAlign: 'center',
  },
  gameArea: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    height: 150,
    width: 300,
  },
  box: {
    width: 100,
    height: 100,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  dropZone: {
    right: 40,
    backgroundColor: COLORS.background,
    borderWidth: 3,
    borderColor: COLORS.muted,
    borderStyle: 'dashed',
  },
  successZone: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.success,
    borderStyle: 'solid',
  },
  draggableBox: {
    left: 40,
    backgroundColor: COLORS.accent, // Star Yellow
    zIndex: 10,
    elevation: 10,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  letterText: {
    fontSize: 60,
    color: COLORS.primary,
    fontWeight: '900',
  },
});
