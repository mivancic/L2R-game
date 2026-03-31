import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { COLORS, SIZES } from '../../utils/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ParentGate'>;
};

export const ParentGate = ({ navigation }: Props) => {
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);

  // Simple math problem gate
  const [num1] = useState(Math.floor(Math.random() * 5) + 1);
  const [num2] = useState(Math.floor(Math.random() * 5) + 1);
  const answer = num1 + num2;

  // generate some random wrong answers
  const options = [answer, answer + 1, answer - 1, answer + 2].sort(() => Math.random() - 0.5);

  const handleOptionPress = (option: number, index: number) => {
    setPressedIndex(index);
    if (option === answer) {
      setTimeout(() => {
        navigation.replace('ParentDashboard');
      }, 500);
    } else {
      setTimeout(() => {
        setPressedIndex(null);
        navigation.goBack(); // Kicks child out if wrong
      }, 500);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Za roditelje</Text>
        <Text style={styles.subtitle}>Riješi zadatak za nastavak:</Text>

        <Text style={styles.math}>{num1} + {num2} = ?</Text>

        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionBtn,
                pressedIndex === index && option === answer && styles.correctBtn,
                pressedIndex === index && option !== answer && styles.wrongBtn,
              ]}
              onPress={() => handleOptionPress(option, index)}
              disabled={pressedIndex !== null}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
           style={styles.cancelBtn}
           onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Odustani</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.9)', // transparent dark blue
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius * 2,
    padding: 30,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.muted,
  },
  title: {
    fontSize: SIZES.h2,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: SIZES.body,
    color: COLORS.muted,
    marginBottom: 20,
  },
  math: {
    fontSize: 40,
    color: COLORS.accent,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
  },
  optionBtn: {
    backgroundColor: COLORS.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.muted,
  },
  correctBtn: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  wrongBtn: {
    backgroundColor: COLORS.danger,
    borderColor: COLORS.danger,
  },
  optionText: {
    fontSize: SIZES.h3,
    color: COLORS.text,
    fontWeight: 'bold',
  },
  cancelBtn: {
    marginTop: 30,
    padding: 10,
  },
  cancelText: {
    color: COLORS.muted,
    fontSize: SIZES.body,
  },
});
