import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export const Card = React.forwardRef<View, CardProps>(({ style, children, ...props }, ref) => {
  return (
    <View ref={ref} style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    backgroundColor: '#ffffff',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
});

Card.displayName = 'Card';
