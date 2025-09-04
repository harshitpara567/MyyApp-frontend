import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';

const OnboardingBMIScreen = ({ navigation }) => {
  const { user, updateUser } = useAuth();

  const [age, setAge] = useState(user?.metrics?.age ? String(user.metrics.age) : '');
  const [heightCm, setHeightCm] = useState(user?.metrics?.heightCm ? String(user.metrics.heightCm) : '');
  const [weightKg, setWeightKg] = useState(user?.metrics?.weightKg ? String(user.metrics.weightKg) : '');
  const [gender, setGender] = useState(user?.metrics?.gender || 'male');

  const bmi = useMemo(() => {
    const h = parseFloat(heightCm);
    const w = parseFloat(weightKg);
    if (!h || !w || h <= 0 || w <= 0) return null;
    const meters = h / 100;
    return +(w / (meters * meters)).toFixed(1);
  }, [heightCm, weightKg]);

  const bmiCategory = useMemo(() => {
    if (bmi == null) return '';
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  }, [bmi]);

  const onContinue = () => {
    const parsedAge = parseInt(age, 10);
    const h = parseFloat(heightCm);
    const w = parseFloat(weightKg);

    if (!parsedAge || !h || !w) {
      Alert.alert('Missing info', 'Please enter age, height and weight.');
      return;
    }
    if (parsedAge < 5 || parsedAge > 120) {
      Alert.alert('Invalid age', 'Please enter a valid age (5-120).');
      return;
    }
    if (h < 50 || h > 250) {
      Alert.alert('Invalid height', 'Please enter height in cm (50-250).');
      return;
    }
    if (w < 10 || w > 300) {
      Alert.alert('Invalid weight', 'Please enter weight in kg (10-300).');
      return;
    }

    const updated = {
      ...user,
      metrics: {
        age: parsedAge,
        heightCm: h,
        weightKg: w,
        gender,
        bmi,
      },
    };
    updateUser(updated);
    navigation.replace('MainTabs');
  };

  const GenderOption = ({ value, label, icon }) => (
    <TouchableOpacity
      style={[styles.genderOption, gender === value && styles.genderOptionActive]}
      onPress={() => setGender(value)}
    >
      <Ionicons name={icon} size={20} color={gender === value ? '#fff' : '#007AFF'} />
      <Text style={[styles.genderLabel, gender === value && styles.genderLabelActive]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tell us about you</Text>
      <Text style={styles.subtitle}>We'll personalize your experience</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Age</Text>
        <TextInput
          value={age}
          onChangeText={setAge}
          placeholder="Age"
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderRow}>
          <GenderOption value="male" label="Male" icon="male" />
          <GenderOption value="female" label="Female" icon="female" />
          <GenderOption value="other" label="Other" icon="person" />
        </View>

        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          value={heightCm}
          onChangeText={setHeightCm}
          placeholder="e.g., 170"
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          value={weightKg}
          onChangeText={setWeightKg}
          placeholder="e.g., 65"
          keyboardType="numeric"
          style={styles.input}
        />

        <View style={styles.bmiRow}>
          <View style={styles.bmiBox}>
            <Text style={styles.bmiTitle}>BMI</Text>
            <Text style={styles.bmiValue}>{bmi ?? '--'}</Text>
          </View>
          <View style={styles.bmiBox}>
            <Text style={styles.bmiTitle}>Category</Text>
            <Text style={styles.bmiValue}>{bmi ? bmiCategory : '--'}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.continueButton} onPress={onContinue}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 10,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111827',
  },
  genderRow: {
    flexDirection: 'row',
    gap: 10,
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#c7d2fe',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    marginRight: 8,
    gap: 8,
  },
  genderOptionActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  genderLabel: {
    color: '#1f2937',
    fontWeight: '600',
  },
  genderLabelActive: {
    color: '#fff',
  },
  bmiRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  bmiBox: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  bmiTitle: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  bmiValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  continueButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  continueText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default OnboardingBMIScreen;
