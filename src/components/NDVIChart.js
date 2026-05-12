import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit'; // Better compat than victory-native for simple lines

export const NDVIChart = ({ data }) => {
  const theme = useTheme();
  
  // Format data for chart
  const validData = data && data.length === 8 ? data.map(v => parseFloat(v) || 0) : [0.2, 0.3, 0.4, 0.6, 0.8, 0.7, 0.5, 0.3];
  
  const chartData = {
    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        data: validData,
        color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`, // theme.colors.primary
        strokeWidth: 3
      }
    ],
    legend: ["NDVI Value"]
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: "4",
      strokeWidth: "2",
      stroke: theme.colors.primary
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vegetation Health Trajectory</Text>
      <LineChart
        data={chartData}
        width={Dimensions.get("window").width - 64} // from padding
        height={220}
        yAxisInterval={1}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  chart: {
    borderRadius: 16,
  }
});
