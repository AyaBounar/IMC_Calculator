import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    if (weight && height) {
      const heightInMeters = parseFloat(height) / 100;
      const calculatedBMI = parseFloat(weight) / (heightInMeters * heightInMeters);
      setBmi(calculatedBMI.toFixed(2));
    }
  };

  const getBMICategory = (bmiValue) => {
    if (bmiValue < 18.5) return { category: 'Maigreur', color: '#22D3EE' };
    if (bmiValue >= 18.5 && bmiValue < 25) return { category: 'Normal', color: '#22C55E' };
    if (bmiValue >= 25 && bmiValue < 30) return { category: 'Surpoids', color: '#FACC15' };
    if (bmiValue >= 30 && bmiValue < 40) return { category: 'Obésité modérée', color: '#FB923C' };
    return { category: 'Obésité Sévère', color: '#EF4444' };
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>IMC For Il-Master BDCC 1</Text>
          <Text style={styles.headerSubtitle}>Calculateur d'IMC</Text>
        </View>

        <View style={styles.content}>
          {/* BMI Scale */}
          <View style={styles.scaleContainer}>
            <View style={styles.scaleLabels}>
              <Text style={[styles.scaleLabel, { color: '#22D3EE' }]}>Maigreur</Text>
              <Text style={[styles.scaleLabel, { color: '#22C55E' }]}>Normal</Text>
              <Text style={[styles.scaleLabel, { color: '#FACC15' }]}>Surpoids</Text>
              <Text style={[styles.scaleLabel, { color: '#FB923C' }]}>Obésité modérée</Text>
              <Text style={[styles.scaleLabel, { color: '#EF4444' }]}>Obésité Sévère</Text>
            </View>
            
            <View style={styles.scaleBar}>
              <View style={[styles.scaleSegment, { backgroundColor: '#22D3EE' }]} />
              <View style={[styles.scaleSegment, { backgroundColor: '#22C55E' }]} />
              <View style={[styles.scaleSegment, { backgroundColor: '#FACC15' }]} />
              <View style={[styles.scaleSegment, { backgroundColor: '#FB923C' }]} />
              <View style={[styles.scaleSegment, { backgroundColor: '#EF4444' }]} />
            </View>
            
            <View style={styles.scaleValues}>
              <Text style={styles.scaleValue}>&lt;18.5</Text>
              <Text style={styles.scaleValue}>18.5-25</Text>
              <Text style={styles.scaleValue}>25-30</Text>
              <Text style={styles.scaleValue}>30-40</Text>
              <Text style={styles.scaleValue}>&gt;40</Text>
            </View>
          </View>

          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <View style={styles.inputRow}>
              <Text style={styles.inputLabel}>Poids</Text>
              <TextInput
                style={styles.input}
                value={weight}
                onChangeText={setWeight}
                placeholder="Entrez votre poids"
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
              <Text style={styles.inputUnit}>Kg</Text>
            </View>

            <View style={styles.inputRow}>
              <Text style={styles.inputLabel}>Taille</Text>
              <TextInput
                style={styles.input}
                value={height}
                onChangeText={setHeight}
                placeholder="Entrez votre taille"
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
              <Text style={styles.inputUnit}>Cm</Text>
            </View>
          </View>

          {/* Calculate Button */}
          <TouchableOpacity style={styles.button} onPress={calculateBMI}>
            <Text style={styles.buttonText}>Calculer IMC</Text>
          </TouchableOpacity>

          {/* Result */}
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>
              Votre IMC est: {bmi ? bmi : ''}
            </Text>

            {bmi && (
              <View style={styles.resultBox}>
                <Text style={[styles.categoryText, { color: getBMICategory(parseFloat(bmi)).color }]}>
                  {getBMICategory(parseFloat(bmi)).category}
                </Text>
                
                <Text style={styles.adviceText}>
                  {parseFloat(bmi) < 18.5 && "Vous êtes en sous-poids. Consultez un professionnel de santé."}
                  {parseFloat(bmi) >= 18.5 && parseFloat(bmi) < 25 && "Votre poids est normal. Continuez ainsi!"}
                  {parseFloat(bmi) >= 25 && parseFloat(bmi) < 30 && "Vous êtes en surpoids. Adoptez un mode de vie sain."}
                  {parseFloat(bmi) >= 30 && parseFloat(bmi) < 40 && "Vous êtes en obésité modérée. Consultez un médecin."}
                  {parseFloat(bmi) >= 40 && "Vous êtes en obésité sévère. Consultez rapidement un médecin."}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>IMC = Poids (kg) / Taille² (m)</Text>
          <Text style={styles.footerText}>Il-Master BDCC 1 © 2024</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  card: {
    marginTop: 50,
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 50,
  },
  header: {
    backgroundColor: '#7C3AED',
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E9D5FF',
    marginTop: 4,
  },
  content: {
    padding: 24,
  },
  scaleContainer: {
    marginBottom: 24,
  },
  scaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  scaleLabel: {
    fontSize: 10,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  scaleBar: {
    flexDirection: 'row',
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
  },
  scaleSegment: {
    flex: 1,
  },
  scaleValues: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  scaleValue: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6B7280',
    flex: 1,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    width: 60,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
    paddingHorizontal: 8,
  },
  inputUnit: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginLeft: 8,
  },
  button: {
    backgroundColor: '#7C3AED',
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultContainer: {
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  resultBox: {
    backgroundColor: '#F5F3FF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 2,
    borderColor: '#DDD6FE',
    width: '100%',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  adviceText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
});