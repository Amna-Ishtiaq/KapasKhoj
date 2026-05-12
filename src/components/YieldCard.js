import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Title, Paragraph, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export const YieldCard = ({ yieldValue, performance, confidence, date, variety, location }) => {
  const theme = useTheme();

  const getPerformanceColor = () => {
    switch (performance) {
      case 'High': return theme.colors.success;
      case 'Medium': return theme.colors.warning;
      case 'Low': return theme.colors.error;
      default: return theme.colors.primary;
    }
  };

  const getPerformanceIcon = () => {
    switch (performance) {
      case 'High': return 'trending-up';
      case 'Medium': return 'trending-neutral';
      case 'Low': return 'trending-down';
      default: return 'sprout';
    }
  };

  return (
    <Card style={styles.card} elevation={4}>
      <Card.Content>
        <View style={styles.header}>
          <View>
            <Text style={styles.date}>{date ? new Date(date).toLocaleDateString() : 'Today'}</Text>
            {variety && location && (
              <Text style={styles.subtitle}>{variety} • {location}</Text>
            )}
          </View>
          <View style={[styles.badge, { backgroundColor: getPerformanceColor() + '22' }]}>
            <MaterialCommunityIcons name={getPerformanceIcon()} size={20} color={getPerformanceColor()} />
            <Text style={[styles.badgeText, { color: getPerformanceColor() }]}>{performance}</Text>
          </View>
        </View>

        <View style={styles.mainContent}>
          <Text style={styles.yieldLabel}>Predicted Yield</Text>
          <View style={styles.yieldRow}>
            <Text style={[styles.yieldValue, { color: theme.colors.primary }]}>
              {yieldValue}
            </Text>
            <Text style={styles.unit}>kg/ha</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerItem}>
            <MaterialCommunityIcons name="brain" size={16} color={theme.colors.secondary} />
            <Text style={styles.footerText}>Ensemble (ANN+SVM)</Text>
          </View>
          <View style={styles.footerItem}>
            <MaterialCommunityIcons name="check-decagram" size={16} color={theme.colors.secondary} />
            <Text style={styles.footerText}>{confidence}% Confidence</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontWeight: 'bold',
    marginLeft: 4,
    fontSize: 12,
  },
  mainContent: {
    alignItems: 'center',
    marginVertical: 16,
  },
  yieldLabel: {
    fontSize: 14,
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  yieldRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  yieldValue: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  unit: {
    fontSize: 18,
    color: '#666',
    marginLeft: 8,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 16,
    marginTop: 8,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
});
