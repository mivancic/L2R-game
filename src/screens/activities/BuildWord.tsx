import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS
} from 'react-native-reanimated';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { COLORS, SIZES } from '../../utils/theme';
import { speakText } from '../../utils/audio';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'BuildWord'>;
};

import { useAppStore } from '../../store/appStore';
import { generateLessonData } from '../../data/lessons';

export const BuildWord = ({ navigation }: Props) => {
  const { progress } = useAppStore();
  const LESSON_DATA = generateLessonData(progress.currentLesson, 'BuildWord') as any;
  const [isSuccess, setIsSuccess] = useState(false);

  // We'll drag syllable1 to syllable2
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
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
      const targetX = 140; // The distance to snap
      const targetY = 0;
      const distanceX = Math.abs(translateX.value - targetX);
      const distanceY = Math.abs(translateY.value - targetY);

      if (distanceX < 70 && distanceY < 70) {
        // Snap
        translateX.value = withSpring(targetX);
        translateY.value = withSpring(targetY);
        runOnJS(handleSuccess)();
      } else {
        // Return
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
    speakText(LESSON_DATA.target);
    speakText(`Bravo! To je ${LESSON_DATA.target.toLowerCase()}.`);
    setTimeout(() => {
      navigation.replace('RewardScreen');
    }, 2500);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.instructionText}>{LESSON_DATA.instruction}</Text>

        <Image source={{ uri: LESSON_DATA.imageUrl }} style={styles.image} />

        <View style={styles.gameArea}>
          {/* Static drop zone for syllable 2 */}
          <View style={[styles.box, styles.dropZone, isSuccess && styles.successZone]}>
             <TouchableOpacity onPress={() => { if (!isSuccess) speakText(LESSON_DATA.syllable2); }} style={[StyleSheet.absoluteFillObject, {justifyContent: "center", alignItems: "center"}]}>
                <Text style={styles.letterText}>{LESSON_DATA.syllable2}</Text>
             </TouchableOpacity>
          </View>

          {/* Draggable syllable 1 */}
          <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.box, styles.draggableBox, animatedStyle]}>
              <TouchableOpacity onPress={() => { if (!isSuccess) speakText(LESSON_DATA.syllable1); }} style={[StyleSheet.absoluteFillObject, {justifyContent: "center", alignItems: "center"}]} disabled={isSuccess}>
                  <Text style={styles.letterText}>{LESSON_DATA.syllable1}</Text>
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
    paddingTop: 60,
  },
  instructionText: {
    fontSize: SIZES.h2,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 60,
    borderRadius: 20,
    backgroundColor: '#FFF',
  },
  gameArea: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    height: 150,
    width: 340,
  },
  box: {
    width: 120,
    height: 100,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  dropZone: {
    right: 30,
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
    left: 30,
    backgroundColor: COLORS.accent,
    zIndex: 10,
    elevation: 10,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  letterText: {
    fontSize: 40,
    color: COLORS.primary,
    fontWeight: '900',
  },
});
