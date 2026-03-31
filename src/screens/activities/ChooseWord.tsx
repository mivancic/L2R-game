import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { COLORS, SIZES } from '../../utils/theme';
import { speakText } from '../../utils/audio';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ChooseWord'>;
};

import { useAppStore } from '../../store/appStore';
import { generateLessonData } from '../../data/lessons';

export const ChooseWord = ({ navigation }: Props) => {
  const { progress } = useAppStore();
  const LESSON_DATA = generateLessonData(progress.currentLesson, 'ChooseWord') as any;
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  useEffect(() => {
    setShuffledOptions([...LESSON_DATA.options].sort(() => Math.random() - 0.5));
    speakText(LESSON_DATA.instruction);
  }, []);

  const handlePress = (word: string) => {
    setSelectedWord(word);
    speakText(word);

    if (word === LESSON_DATA.target) {
      setTimeout(() => {
        speakText(`Točno! To je ${LESSON_DATA.target.toLowerCase()}.`);
        setTimeout(() => {
          navigation.replace('RewardScreen');
        }, 1500);
      }, 800);
    } else {
      setTimeout(() => {
        speakText('Probaj još jednom.');
        setSelectedWord(null);
      }, 800);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.helpButton} onPress={() => speakText(LESSON_DATA.instruction)}>
        <Text style={styles.helpIcon}>🔊</Text>
      </TouchableOpacity>

      <Text style={styles.instructionText}>{LESSON_DATA.instruction}</Text>

      <Image source={{ uri: LESSON_DATA.imageUrl }} style={styles.image} />

      <View style={styles.optionsContainer}>
        {shuffledOptions.map((word, index) => {
          const isCorrect = selectedWord === word && word === LESSON_DATA.target;
          const isWrong = selectedWord === word && word !== LESSON_DATA.target;

          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.wordButton,
                isCorrect && styles.correctButton,
                isWrong && styles.wrongButton,
              ]}
              onPress={() => handlePress(word)}
              disabled={selectedWord !== null}
            >
              <Text style={[styles.wordText, (isCorrect || isWrong) && {color: COLORS.primary}]}>{word}</Text>
            </TouchableOpacity>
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
    padding: 20,
    paddingTop: 80,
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
    marginBottom: 40,
    textAlign: 'center',
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 50,
    borderRadius: 30,
    backgroundColor: '#FFF',
    borderWidth: 4,
    borderColor: COLORS.secondary,
  },
  optionsContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 15,
  },
  wordButton: {
    backgroundColor: COLORS.background,
    width: '80%',
    paddingVertical: 20,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.muted,
  },
  correctButton: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  wrongButton: {
    backgroundColor: COLORS.danger,
    borderColor: COLORS.danger,
    opacity: 0.6,
  },
  wordText: {
    fontSize: SIZES.h1,
    color: COLORS.text,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
