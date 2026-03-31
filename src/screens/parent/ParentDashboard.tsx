import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useAppStore } from '../../store/appStore';
import { COLORS, SIZES } from '../../utils/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ParentDashboard'>;
};

export const ParentDashboard = ({ navigation }: Props) => {
  const { childProfile, progress, resetProgress } = useAppStore();

  const handleReset = () => {
    // In a real app, show confirmation alert first
    resetProgress();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Postavke za roditelje</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profil</Text>
        <Text style={styles.infoText}>Ime: {childProfile?.name}</Text>
        <Text style={styles.infoText}>Dob: {childProfile?.age}</Text>
        <Text style={styles.infoText}>
          Slova: {childProfile?.useUppercase ? 'Samo velika tiskana' : 'Velika i mala'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Napredak</Text>
        <Text style={styles.infoText}>Svijet: {progress.currentWorld}</Text>
        <Text style={styles.infoText}>Lekcija: {progress.currentLesson}</Text>
        <Text style={styles.infoText}>Skupljeno naljepnica: {progress.stickersEarned}</Text>
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
        <Text style={styles.resetBtnText}>IZBRIŠI PODATKE</Text>
      </TouchableOpacity>

      <TouchableOpacity
         style={styles.backBtn}
         onPress={() => navigation.navigate('ChildHome')}
      >
        <Text style={styles.backBtnText}>NATRAG NA IGRU</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: SIZES.h2,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.muted,
  },
  cardTitle: {
    fontSize: SIZES.h3,
    color: COLORS.accent,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    fontSize: SIZES.body,
    color: COLORS.text,
    marginBottom: 5,
  },
  resetBtn: {
    backgroundColor: COLORS.danger,
    padding: 15,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginTop: 20,
  },
  resetBtnText: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  backBtn: {
    backgroundColor: COLORS.secondary,
    padding: 15,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginTop: 15,
  },
  backBtnText: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
});
