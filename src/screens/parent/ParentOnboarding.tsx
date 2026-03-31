import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Switch, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useAppStore } from '../../store/appStore';
import { COLORS, SIZES } from '../../utils/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ParentOnboarding'>;
};

export const ParentOnboarding = ({ navigation }: Props) => {
  const { completeOnboarding } = useAppStore();

  const [name, setName] = useState('');
  const [age, setAge] = useState('5');
  const [useUppercase, setUseUppercase] = useState(true);

  const handleFinish = () => {
    if (name.trim()) {
      completeOnboarding({
        name: name.trim(),
        age: parseInt(age) || 5,
        useUppercase,
      });
      // App store change will automatically re-render the main navigator and show ChildHome
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dobrodošli!</Text>
      <Text style={styles.subtitle}>Prilagodite aplikaciju za svoje dijete.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Ime djeteta</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Unesite ime"
          placeholderTextColor={COLORS.muted}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Dob djeteta</Text>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          placeholder="5"
          placeholderTextColor={COLORS.muted}
        />
      </View>

      <View style={[styles.inputContainer, styles.row]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Samo velika tiskana slova</Text>
          <Text style={styles.helpText}>Preporučeno za početnike</Text>
        </View>
        <Switch
          value={useUppercase}
          onValueChange={setUseUppercase}
          trackColor={{ false: COLORS.muted, true: COLORS.secondary }}
          thumbColor={COLORS.text}
        />
      </View>

      <TouchableOpacity
        style={[styles.button, !name.trim() && styles.buttonDisabled]}
        onPress={handleFinish}
        disabled={!name.trim()}
      >
        <Text style={styles.buttonText}>ZAPOČNI</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SIZES.padding * 2,
    justifyContent: 'center',
  },
  title: {
    fontSize: SIZES.h1,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: SIZES.body,
    color: COLORS.muted,
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: COLORS.text,
    fontSize: SIZES.body,
    marginBottom: 5,
    fontWeight: '600',
  },
  helpText: {
    color: COLORS.muted,
    fontSize: SIZES.small,
  },
  input: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    padding: 15,
    color: COLORS.text,
    fontSize: SIZES.body,
    borderWidth: 1,
    borderColor: COLORS.muted,
  },
  button: {
    backgroundColor: COLORS.secondary,
    padding: 15,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: COLORS.muted,
    opacity: 0.5,
  },
  buttonText: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: SIZES.h3,
  },
});
