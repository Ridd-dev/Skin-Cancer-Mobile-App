import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ConfidenceChartProps {
  confidence: number;
  size?: number;
  strokeWidth?: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export const ConfidenceChart: React.FC<ConfidenceChartProps> = ({
  confidence,
  size = 120,
  riskLevel,
}) => {
  const getColor = () => {
    switch (riskLevel) {
      case 'high':
        return '#dc2626';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.chart,
          {
            width: size,
            height: size,
            borderColor: getColor(),
          },
        ]}
      >
        <Text style={[styles.percentage, { color: getColor() }]}>
          {`${Math.round(confidence * 100)}%`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  chart: {
    borderRadius: 60,
    borderWidth: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  },
  percentage: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
