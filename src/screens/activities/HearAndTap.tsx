import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  withRepeat,
  Easing
} from 'react-native-reanimated';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { COLORS, SIZES } from '../../utils/theme';
import { speakText } from '../../utils/audio';

const { width, height } = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'HearAndTap'>;
};

import { useAppStore } from '../../store/appStore';
import { generateLessonData } from '../../data/lessons';

export const HearAndTap = ({ navigation }: Props) => {
  const { progress } = useAppStore();
  const LESSON_DATA = generateLessonData(progress.currentLesson, 'HearAndTap') as any;
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  // Animation values
  const floatAnim = useSharedValue(0);

  useEffect(() => {
    // Shuffle options on mount
    setShuffledOptions([...LESSON_DATA.options].sort(() => Math.random() - 0.5));

    // Play instruction immediately
    speakText(LESSON_DATA.instruction);

    // Continuous floating animation for the "planets"
    floatAnim.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(10, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const handlePress = (letter: string) => {
    setSelectedLetter(letter);
    speakText(letter); // Play the letter sound

    if (letter === LESSON_DATA.target) {
      speakText('Odlično! Bravo!');
      setTimeout(() => {
        navigation.replace('RewardScreen');
      }, 1500);
    } else {
      speakText('Probaj još jednom.');
      setTimeout(() => setSelectedLetter(null), 1000);
    }
  };

  const animatedFloatingStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: floatAnim.value }],
    };
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.helpButton} onPress={() => speakText(LESSON_DATA.instruction)}>
        <Text style={styles.helpIcon}>🔊</Text>
      </TouchableOpacity>

      <Text style={styles.instructionText}>{LESSON_DATA.instruction}</Text>

      <View style={styles.planetsContainer}>
        {shuffledOptions.map((letter, index) => {
          const isCorrect = selectedLetter === letter && letter === LESSON_DATA.target;
          const isWrong = selectedLetter === letter && letter !== LESSON_DATA.target;

          return (
            <Animated.View key={index} style={[styles.planetWrapper, animatedFloatingStyle]}>
              <TouchableOpacity
                style={[
                  styles.planet,
                  isCorrect && styles.correctPlanet,
                  isWrong && styles.wrongPlanet,
                ]}
                onPress={() => handlePress(letter)}
                disabled={selectedLetter !== null}
              >
                <Text style={styles.letter}>{letter}</Text>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  helpButton: {
    position: 'absolute',
    top: 60,
    right: 30,
    backgroundColor: COLORS.background,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.secondary,
  },
  helpIcon: {
    fontSize: 30,
  },
  instructionText: {
    fontSize: SIZES.h2,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 60,
    textAlign: 'center',
  },
  planetsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    flexWrap: 'wrap',
    gap: 20,
  },
  planetWrapper: {
    // Add varying delays or starting points for float if desired
  },
  planet: {
    width: 100,
    height: 100,
    borderRadius: 50, // Circle
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: COLORS.accent,
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  correctPlanet: {
    backgroundColor: COLORS.success,
    borderColor: '#FFF',
  },
  wrongPlanet: {
    backgroundColor: COLORS.danger,
    borderColor: '#000',
    opacity: 0.6,
  },
  letter: {
    fontSize: 50,
    color: COLORS.text,
    fontWeight: 'bold',
  },
});
