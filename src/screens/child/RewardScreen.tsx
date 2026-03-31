import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence
} from 'react-native-reanimated';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { COLORS, SIZES } from '../../utils/theme';
import { speakText } from '../../utils/audio';
import { useAppStore } from '../../store/appStore';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'RewardScreen'>;
};

export const RewardScreen = ({ navigation }: Props) => {
  const { updateProgress, progress } = useAppStore();
  const scaleAnim = useSharedValue(0);

  useEffect(() => {
    // Add sticker logic and increment lesson
    updateProgress({
        stickersEarned: progress.stickersEarned + 1,
        currentLesson: progress.currentLesson + 1
    });

    speakText('Bravo! Osvojio si novu naljepnicu!');

    // Sticker pop-in animation
    scaleAnim.value = withSequence(
      withTiming(1.2, { duration: 500 }),
      withSpring(1)
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleAnim.value }],
    };
  });

  const handleContinue = () => {
    // Return to home or next lesson
    navigation.navigate('ChildHome');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bravo!</Text>

      <Animated.View style={[styles.stickerContainer, animatedStyle]}>
         <Text style={styles.stickerText}>⭐</Text>
      </Animated.View>

      <Text style={styles.subtitle}>Nova naljepnica!</Text>

      <Text style={styles.totalText}>Ukupno: {progress.stickersEarned + 1} ⭐</Text>

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>DALJE</Text>
      </TouchableOpacity>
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
  title: {
    fontSize: SIZES.h1 * 1.5,
    color: COLORS.accent,
    fontWeight: 'bold',
    marginBottom: 50,
    textShadowColor: COLORS.secondary,
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  stickerContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 5,
    borderColor: COLORS.accent,
    elevation: 10,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
  },
  stickerText: {
    fontSize: 100,
  },
  subtitle: {
    fontSize: SIZES.h2,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  totalText: {
    fontSize: SIZES.body,
    color: COLORS.muted,
    marginBottom: 50,
  },
  button: {
    backgroundColor: COLORS.success,
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 40,
    elevation: 5,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: SIZES.h2,
    fontWeight: 'bold',
  },
});
