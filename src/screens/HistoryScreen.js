import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Text, Card, IconButton, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useHistory } from '../hooks/useHistory';

const HistoryScreen = ({ navigation }) => {
  const theme = useTheme();
  const { history, deletePrediction, clearHistory } = useHistory();

  const handleDelete = (id) => {
    Alert.alert(
      "Delete Record",
      "Are you sure you want to delete this prediction record?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", onPress: () => deletePrediction(id), style: 'destructive' }
      ]
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      "Clear History",
      "Are you sure you want to delete ALL prediction records? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear All", onPress: () => clearHistory(), style: 'destructive' }
      ]
    );
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        history.length > 0 ? (
          <IconButton
            icon="trash-can-outline"
            color={theme.colors.error}
            onPress={handleClearAll}
          />
        ) : null
      ),
    });
  }, [navigation, history]);

  const renderItem = ({ item }) => (
    <Card style={styles.card} onPress={() => navigation.navigate('Result', { result: item })}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.leftCol}>
          <Text style={styles.yieldValue}>{item.yield} <Text style={styles.yieldUnit}>kg/ha</Text></Text>
          <Text style={styles.details}>{item.variety} • {item.location}</Text>
          <Text style={styles.date}>{new Date(item.timestamp).toLocaleString()}</Text>
        </View>
        <View style={styles.rightCol}>
          <View style={[
            styles.badge, 
            { backgroundColor: item.performance === 'High' ? theme.colors.success + '22' : item.performance === 'Medium' ? theme.colors.warning + '22' : theme.colors.error + '22' }
          ]}>
            <Text style={{ 
              color: item.performance === 'High' ? theme.colors.success : item.performance === 'Medium' ? theme.colors.warning : theme.colors.error, 
              fontSize: 12, fontWeight: 'bold' 
            }}>{item.performance}</Text>
          </View>
          <IconButton
            icon="delete-outline"
            size={20}
            color="#999"
            onPress={() => handleDelete(item.id)}
          />
        </View>
      </Card.Content>
    </Card>
  );

  if (history.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons name="history" size={64} color="#ccc" />
        <Text style={styles.emptyTitle}>No History Found</Text>
        <Text style={styles.emptyText}>Your past predictions will appear here.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.statsHeader}>
        <Text style={styles.statsText}>Total Records: {history.length}</Text>
      </View>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  statsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(46, 125, 50, 0.1)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(46, 125, 50, 0.2)',
  },
  statsText: {
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  leftCol: {
    flex: 1,
  },
  rightCol: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  yieldValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  yieldUnit: {
    fontSize: 14,
    fontWeight: 'normal',
    color: '#666',
  },
  details: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5DC',
    padding: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
});

export default HistoryScreen;
