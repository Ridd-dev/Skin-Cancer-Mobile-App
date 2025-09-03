const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.alias = {
  '@': path.resolve(__dirname, 'src'),
  '@/components': path.resolve(__dirname, 'src/components'),
  '@/services': path.resolve(__dirname, 'src/services'),
  '@/types': path.resolve(__dirname, 'src/types'),
  '@/context': path.resolve(__dirname, 'src/context'),
  '@/hooks': path.resolve(__dirname, 'src/hooks'),
  '@/assets': path.resolve(__dirname, 'src/assets'),
};

module.exports = config;
