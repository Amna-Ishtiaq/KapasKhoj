import React from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Card, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const AboutScreen = () => {
  const theme = useTheme();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="sprout" size={60} color={theme.colors.primary} />
        </View>
        <Text style={styles.appName}>CottonYield AI</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Research Project</Text>
          <Text style={styles.paragraph}>
            This application is part of the research project "Cotton Yield Prediction Using Machine Learning." It utilizes 54 different features encompassing environmental data, soil properties, water management practices, vegetative health (NDVI), and genetic markers (SNPs) to accurately forecast cotton yield in kg/ha.
          </Text>
          <Text style={styles.paragraph}>
            The application primarily serves farmers and agricultural researchers across Pakistan, particularly covering multi-site locations at MNS University of Agriculture Multan.
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Machine Learning Architecture</Text>
          <View style={styles.mlRow}>
            <MaterialCommunityIcons name="brain" size={24} color={theme.colors.secondary} />
            <Text style={styles.mlText}>Artificial Neural Networks (ANN)</Text>
          </View>
          <View style={styles.mlRow}>
            <MaterialCommunityIcons name="chart-scatter-plot" size={24} color={theme.colors.secondary} />
            <Text style={styles.mlText}>Support Vector Machines (SVM)</Text>
          </View>
          <Text style={styles.paragraph}>
            The application uses an ensemble approach, combining the predictive power of both ANN and SVM to provide high-accuracy forecasts and robust confidence intervals.
          </Text>
          <View style={styles.metricContainer}>
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>0.92</Text>
              <Text style={styles.metricLabel}>R² Score</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>124</Text>
              <Text style={styles.metricLabel}>RMSE</Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>85</Text>
              <Text style={styles.metricLabel}>MAE</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>References</Text>
          <View style={styles.refItem}>
            <MaterialCommunityIcons name="book-open-variant" size={20} color={theme.colors.primary} />
            <Text style={styles.refText}>Hashim & Ali (2025). "Machine Learning in Precision Agriculture"</Text>
          </View>
          <View style={styles.refItem}>
            <MaterialCommunityIcons name="book-open-variant" size={20} color={theme.colors.primary} />
            <Text style={styles.refText}>Yousaf et al. (2025). "SNP Markers for Drought Resistance in Cotton"</Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Research Team</Text>
          <Text style={styles.teamMember}>Moavia Atteq</Text>
          <Text style={styles.teamMember}>Hammad-ul-Rehman</Text>
          <Text style={styles.teamMember}>Amna Ishtiaq</Text>
          
          <View style={styles.uniContainer}>
            <MaterialCommunityIcons name="school" size={24} color={theme.colors.primary} />
            <Text style={styles.uniText}>MNS University of Agriculture Multan</Text>
          </View>
        </Card.Content>
      </Card>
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
    marginBottom: 24,
    marginTop: 16,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(46, 125, 50, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  version: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  card: {
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
    marginBottom: 12,
  },
  mlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  mlText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    marginLeft: 8,
  },
  metricContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  metricBox: {
    alignItems: 'center',
    backgroundColor: '#F5F5DC',
    padding: 12,
    borderRadius: 8,
    width: '30%',
  },
  metricValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  refItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  refText: {
    flex: 1,
    fontSize: 13,
    color: '#444',
    marginLeft: 8,
    fontStyle: 'italic',
  },
  teamMember: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    paddingLeft: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#F9A825',
  },
  uniContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  uniText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginLeft: 8,
    flex: 1,
  },
});

export default AboutScreen;
