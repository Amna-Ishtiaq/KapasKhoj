import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, Animated } from 'react-native';
import { Text, Button, Card, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { YieldCard } from '../components/YieldCard';
import { NDVIChart } from '../components/NDVIChart';

const ResultScreen = ({ route, navigation }) => {
  const { result } = route.params;
  const theme = useTheme();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const getInterpretationText = () => {
    if (result.performance === 'High') {
      return "Excellent forecast! Your soil and water management practices align perfectly with this cotton variety's needs. Maintain current irrigation levels during the boll development stage to secure this yield.";
    } else if (result.performance === 'Medium') {
      return "Average forecast. While conditions are fair, you might improve yield by optimizing nitrogen application or ensuring consistent moisture levels (at least 75% irrigation) during critical growth stages.";
    } else {
      return "Low yield forecast. Your crop might be facing stress (water, heat, or salinity). Consider emergency irrigation if water stress is detected, or check soil EC levels to manage salinity.";
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
        
        <View style={styles.header}>
          <MaterialCommunityIcons name="check-circle" size={48} color={theme.colors.success} />
          <Text style={styles.headerTitle}>Prediction Complete</Text>
        </View>

        <YieldCard 
          yieldValue={result.yield}
          performance={result.performance}
          confidence={result.confidence}
          date={result.timestamp}
          variety={result.variety}
          location={result.location}
        />

        <Card style={styles.interpretationCard}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons name="lightbulb-on" size={24} color={theme.colors.accent} />
              <Text style={styles.cardTitle}>Agronomic Interpretation</Text>
            </View>
            <Text style={styles.interpretationText}>{getInterpretationText()}</Text>
          </Card.Content>
        </Card>

        {result.ndviValues && result.ndviValues.some(v => v !== '') && (
          <NDVIChart data={result.ndviValues} />
        )}

        <Card style={styles.modelCard}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons name="brain" size={24} color={theme.colors.secondary} />
              <Text style={styles.cardTitle}>Model Insights</Text>
            </View>
            <View style={styles.modelRow}>
              <Text style={styles.modelLabel}>ANN Prediction:</Text>
              <Text style={styles.modelValue}>{result.annPrediction} kg/ha</Text>
            </View>
            <View style={styles.modelRow}>
              <Text style={styles.modelLabel}>SVM Prediction:</Text>
              <Text style={styles.modelValue}>{result.svmPrediction} kg/ha</Text>
            </View>
            <Text style={styles.modelNote}>* Final yield is an ensemble average</Text>
          </Card.Content>
        </Card>

        <View style={styles.buttonContainer}>
          <Button 
            mode="contained" 
            onPress={() => navigation.navigate('Home')}
            style={styles.button}
            color={theme.colors.primary}
          >
            BACK TO HOME
          </Button>
          <Button 
            mode="outlined" 
            onPress={() => navigation.navigate('PredictionForm')}
            style={styles.button}
            color={theme.colors.primary}
          >
            NEW PREDICTION
          </Button>
        </View>
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginVertical: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  interpretationCard: {
    marginVertical: 12,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#333',
  },
  interpretationText: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
  },
  modelCard: {
    marginVertical: 12,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  modelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modelLabel: {
    fontSize: 15,
    color: '#666',
  },
  modelValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  modelNote: {
    fontSize: 12,
    color: '#999',
    marginTop: 12,
    fontStyle: 'italic',
  },
  buttonContainer: {
    marginTop: 24,
  },
  button: {
    marginVertical: 8,
    paddingVertical: 6,
    borderRadius: 8,
    borderColor: '#2E7D32',
  },
});

export default ResultScreen;
