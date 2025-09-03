import React from 'react';
import {
  ActivityIndicator,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle
} from 'react-native';

export interface ButtonProps extends TouchableOpacityProps {
  children?: React.ReactNode;
  loading?: boolean;
  label?: string;
  variant?: 'default' | 'secondary' | 'danger' | 'warning' | 'success' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export const Button = React.forwardRef<View, ButtonProps>(
  ({ variant = 'default', size = 'default', children, loading, label, disabled, style, ...props }, ref) => {
    
    const buttonStyles: ViewStyle[] = [
      {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
      }
    ];

    switch (variant) {
      case 'secondary':
        buttonStyles.push({ backgroundColor: '#f3f4f6' });
        break;
      case 'danger':
        buttonStyles.push({ backgroundColor: '#dc2626' });
        break;
      case 'warning':
        buttonStyles.push({ backgroundColor: '#f59e0b' });
        break;
      case 'success':
        buttonStyles.push({ backgroundColor: '#10b981' });
        break;
      case 'outline':
        buttonStyles.push({ 
          borderWidth: 2, 
          borderColor: '#2563eb', 
          backgroundColor: 'transparent' 
        });
        break;
      case 'ghost':
        buttonStyles.push({ backgroundColor: 'transparent' });
        break;
      default:
        buttonStyles.push({ backgroundColor: '#2563eb' });
    }

    switch (size) {
      case 'sm':
        buttonStyles.push({ height: 36, paddingHorizontal: 16 });
        break;
      case 'lg':
        buttonStyles.push({ height: 56, paddingHorizontal: 32 });
        break;
      case 'icon':
        buttonStyles.push({ height: 40, width: 40 });
        break;
      default:
        buttonStyles.push({ height: 48, paddingHorizontal: 24 });
    }

    if (disabled || loading) {
      buttonStyles.push({ opacity: 0.5 });
    }

    const getTextColor = (): string => {
      switch (variant) {
        case 'secondary': return '#1f2937';
        case 'outline': return '#2563eb';
        case 'ghost': return '#1f2937';
        default: return '#ffffff';
      }
    };

    const getFontSize = (): number => {
      switch (size) {
        case 'sm': return 14;
        case 'lg': return 18;
        default: return 16;
      }
    };

    const textStyle: TextStyle = {
      fontWeight: '600',
      textAlign: 'center',
      fontSize: getFontSize(),
      color: getTextColor(),
    };

    return (
      <TouchableOpacity
        ref={ref}
        style={[buttonStyles, style]}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <ActivityIndicator
            color={variant === 'outline' || variant === 'ghost' ? '#2563eb' : '#ffffff'}
          />
        ) : (
          <>
            {label && <Text style={textStyle}>{label}</Text>}
            {children}
          </>
        )}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';
