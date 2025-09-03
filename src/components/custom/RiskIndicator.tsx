import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react-native';

interface RiskIndicatorProps {
  level: 'low' | 'medium' | 'high';
  showLabel?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const RiskIndicator: React.FC<RiskIndicatorProps> = ({
  level,
  showLabel = true,
  size = 'medium',
}) => {
  const getConfig = () => {
    switch (level) {
      case 'high':
        return {
          color: '#dc2626',
          backgroundColor: '#dc2626',
          icon: AlertTriangle,
          label: 'High Risk',
        };
      case 'medium':
        return {
          color: '#f59e0b',
          backgroundColor: '#f59e0b',
          icon: Info,
          label: 'Medium Risk',
        };
      case 'low':
        return {
          color: '#10b981',
          backgroundColor: '#10b981',
          icon: CheckCircle,
          label: 'Low Risk',
        };
    }
  };

  const getSizeConfig = () => {
    switch (size) {
      case 'small':
        return { iconSize: 16, padding: 4, textSize: 12 };
      case 'medium':
        return { iconSize: 20, padding: 8, textSize: 14 };
      case 'large':
        return { iconSize: 24, padding: 12, textSize: 16 };
    }
  };

  const config = getConfig();
  const sizeConfig = getSizeConfig();
  const Icon = config.icon;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: config.backgroundColor, padding: sizeConfig.padding },
        ]}
      >
        <Icon size={sizeConfig.iconSize} color="white" />
      </View>
      {showLabel && (
        <Text style={[styles.label, { color: config.color, fontSize: sizeConfig.textSize }]}>
          {config.label}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    borderRadius: 20,
  },
  label: {
    marginLeft: 8,
    fontWeight: '600',
  },
});
