import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppStore } from '../../store/appStore';
import { COLORS, SIZES } from '../../utils/theme';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ChildHome'>;
};

export const ChildHome = ({ navigation }: Props) => {
  const { childProfile, progress } = useAppStore();

  const handlePlay = () => {
    // For MVP demonstration, cycle through all 4 activities
    const random = Math.floor(Math.random() * 4);
    if (random === 0) navigation.navigate('HearAndTap');
    else if (random === 1) navigation.navigate('BuildSyllable');
    else if (random === 2) navigation.navigate('BuildWord');
    else navigation.navigate('ChooseWord');
  };

  return (
    <View style={styles.container}>
      {/* Top Bar for Parent Area access */}
      <View style={styles.topBar}>
         <TouchableOpacity
            style={styles.parentButton}
            onLongPress={() => navigation.navigate('ParentGate')}
         >
           <Text style={styles.parentButtonText}>Roditelji</Text>
         </TouchableOpacity>
      </View>

      <View style={styles.centerContent}>
         {/* Mascot Placeholder */}
         <View style={styles.mascotPlaceholder}>
           <Text style={styles.mascotText}>🧑‍🚀 🐶</Text>
         </View>

         <Text style={styles.greeting}>
           Bok{childProfile?.name ? `, ${childProfile.name}` : ''}!
         </Text>

         <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
           <Text style={styles.playButtonText}>IGRAJ</Text>
         </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  topBar: {
    paddingTop: 50,
    paddingHorizontal: 20,
    alignItems: 'flex-end',
  },
  parentButton: {
    backgroundColor: COLORS.background,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.muted,
  },
  parentButtonText: {
    color: COLORS.text,
    fontSize: SIZES.small,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mascotPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 3,
    borderColor: COLORS.secondary,
  },
  mascotText: {
    fontSize: 50,
  },
  greeting: {
    fontSize: SIZES.h1,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
  },
  playButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 40,
    elevation: 5,
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  playButtonText: {
    color: COLORS.text,
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
});
