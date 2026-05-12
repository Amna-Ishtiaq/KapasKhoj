import React from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Text, Card, Button, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useHistory } from '../hooks/useHistory';

const HomeScreen = ({ navigation }) => {
  const theme = useTheme();
  const { history } = useHistory();
  
  const latestPrediction = history.length > 0 ? history[0] : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.title}>Farmer / Researcher</Text>
        </View>
        <MaterialCommunityIcons name="account-circle" size={48} color={theme.colors.primary} />
      </View>

      {latestPrediction ? (
        <Card style={styles.metricsCard} elevation={2}>
          <Card.Content>
            <View style={styles.metricsHeader}>
              <Text style={styles.metricsTitle}>Recent Prediction</Text>
              <Text style={styles.metricsDate}>{new Date(latestPrediction.timestamp).toLocaleDateString()}</Text>
            </View>
            <View style={styles.metricsBody}>
              <Text style={[styles.metricsValue, { color: theme.colors.primary }]}>{latestPrediction.yield}</Text>
              <Text style={styles.metricsUnit}>kg/ha</Text>
            </View>
            <View style={styles.metricsFooter}>
              <Text style={styles.metricsSubText}>{latestPrediction.variety} • {latestPrediction.location}</Text>
              <View style={[styles.badge, { backgroundColor: theme.colors.success + '22' }]}>
                <Text style={{ color: theme.colors.success, fontSize: 12, fontWeight: 'bold' }}>
                  {latestPrediction.confidence}% Conf.
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      ) : (
        <Card style={styles.metricsCard} elevation={2}>
          <Card.Content>
            <View style={styles.metricsHeader}>
              <Text style={styles.metricsTitle}>No recent predictions</Text>
            </View>
            <Text style={styles.metricsSubText}>Start a new prediction to see metrics here.</Text>
          </Card.Content>
        </Card>
      )}

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      
      <View style={styles.actionGrid}>
        <TouchableOpacity 
          style={[styles.actionCard, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.navigate('PredictionForm')}
        >
          <MaterialCommunityIcons name="magic-staff" size={32} color="#fff" />
          <Text style={styles.actionCardTitle}>New Prediction</Text>
          <Text style={styles.actionCardSub}>Run ML Model</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionCard, { backgroundColor: theme.colors.secondary }]}
          onPress={() => navigation.navigate('History')}
        >
          <MaterialCommunityIcons name="history" size={32} color="#fff" />
          <Text style={styles.actionCardTitle}>View History</Text>
          <Text style={styles.actionCardSub}>Past results</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Quick Tips</Text>
      
      <Card style={styles.tipCard} elevation={1}>
        <Card.Content style={styles.tipContent}>
          <View style={[styles.tipIconBox, { backgroundColor: theme.colors.accent + '33' }]}>
            <MaterialCommunityIcons name="water-check" size={24} color={theme.colors.accent} />
          </View>
          <View style={styles.tipTextContainer}>
            <Text style={styles.tipTitle}>Water Management</Text>
            <Text style={styles.tipText}>Maintaining 75% to 100% irrigation during the flowering stage drastically improves yield.</Text>
          </View>
        </Card.Content>
      </Card>
      
      <Card style={styles.tipCard} elevation={1}>
        <Card.Content style={styles.tipContent}>
          <View style={[styles.tipIconBox, { backgroundColor: theme.colors.info + '33' }]}>
            <MaterialCommunityIcons name="thermometer" size={24} color={theme.colors.info} />
          </View>
          <View style={styles.tipTextContainer}>
            <Text style={styles.tipTitle}>Temperature Impact</Text>
            <Text style={styles.tipText}>Heat stress above 35°C can reduce yield. Monitor GDD for optimal harvest timing.</Text>
          </View>
        </Card.Content>
      </Card>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC', // background
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  greeting: {
    fontSize: 16,
    color: '#666',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  metricsCard: {
    marginBottom: 24,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  metricsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    textTransform: 'uppercase',
  },
  metricsDate: {
    fontSize: 12,
    color: '#999',
  },
  metricsBody: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  metricsValue: {
    fontSize: 42,
    fontWeight: 'bold',
  },
  metricsUnit: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
  },
  metricsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  metricsSubText: {
    fontSize: 14,
    color: '#666',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionCard: {
    width: '48%',
    borderRadius: 16,
    padding: 20,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionCardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
  },
  actionCardSub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  tipCard: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  tipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  tipIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tipTextContainer: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
});

export default HomeScreen;
