import { Button } from '@/components/ui/Button';
import { apiService } from '@/services/api';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Camera as CameraIcon, Image as ImageIcon, RotateCcw, X, Zap } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [analyzing, setAnalyzing] = useState(false);
  const [facing, setFacing] = useState<'front' | 'back'>('back');
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>Loading camera...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <CameraIcon size={64} color="#6b7280" />
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionText}>
            We need access to your camera to analyze skin lesions.
          </Text>
          <Button 
            onPress={requestPermission}
            style={styles.permissionButton}
          >
            <Text style={styles.buttonText}>Grant Permission</Text>
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  const analyzeImage = async (imageUri: string) => {
    try {
      setAnalyzing(true);
      console.log('Starting image analysis for URI:', imageUri);
      const result = await apiService.analyzeImage(imageUri);
      console.log('Analysis result:', result);
      router.replace(`/analysis/${result.id}`); // Fixed route path
    } catch (error: any) {
      console.error('Analysis error:', error);
      setAnalyzing(false);
      Alert.alert(
        'Analysis Failed',
        error.message || 'Failed to analyze image. Please check your connection and try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const takePicture = async () => {
    if (!cameraRef.current || analyzing) return;

    try {
      setAnalyzing(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });

      if (photo?.uri) {
        console.log('Photo captured:', photo.uri);
        await analyzeImage(photo.uri);
      }
    } catch (error: any) {
      console.error('Camera error:', error);
      setAnalyzing(false);
      Alert.alert(
        'Camera Error',
        'Failed to take picture. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const pickImageFromGallery = async () => {
    if (analyzing) return;

    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'We need access to your photo library to select images for analysis.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, 
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const imageUri = result.assets[0].uri;
        console.log('Image selected from gallery:', imageUri);
        await analyzeImage(imageUri);
      }
    } catch (error: any) {
      console.error('Gallery picker error:', error);
      Alert.alert(
        'Gallery Error',
        'Failed to select image from gallery. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const toggleCameraFacing = () => setFacing(current => (current === 'back' ? 'front' : 'back'));
  const toggleFlash = () => setFlash(current => (current === 'off' ? 'on' : 'off'));

  if (analyzing) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.analyzingContainer}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.analyzingTitle}>Analyzing Image...</Text>
          <Text style={styles.analyzingText}>
            Our AI is examining your image. This may take a few moments.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing={facing}
          flash={flash}
        />
        
        {/* Overlay content - moved outside CameraView */}
        <View style={styles.overlay}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
              <X size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Skin Analysis</Text>
            <TouchableOpacity onPress={toggleFlash} style={styles.headerButton}>
              <Zap size={24} color={flash === 'on' ? '#fbbf24' : 'white'} />
            </TouchableOpacity>
          </View>

          {/* Guidelines */}
          <View style={styles.guidelinesContainer}>
            <View style={styles.guideline} />
            <Text style={styles.guidelinesText}>
              Position the lesion within the frame or select from gallery
            </Text>
          </View>

          {/* Controls */}
          <View style={styles.controls}>
            <TouchableOpacity onPress={toggleCameraFacing} style={styles.controlButton}>
              <RotateCcw size={24} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={takePicture} 
              style={styles.captureButton}
              disabled={analyzing}
            >
              <View style={styles.captureButtonInner}>
                <CameraIcon size={32} color="white" />
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={pickImageFromGallery} style={styles.controlButton}>
              <ImageIcon size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Instructions */}
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>Photography Tips:</Text>
            <Text style={styles.instructionsText}>
              • Ensure good lighting{'\n'}
              • Hold camera steady{'\n'}
              • Fill frame with lesion{'\n'}
              • Avoid shadows{'\n'}
              • Or select photo from gallery
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  cameraContainer: { flex: 1, position: 'relative' },
  camera: { flex: 1 },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  permissionContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24, 
    backgroundColor: '#f9fafb' 
  },
  permissionTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#1f2937', 
    marginTop: 16, 
    marginBottom: 8, 
    textAlign: 'center' 
  },
  permissionText: { 
    fontSize: 16, 
    color: '#6b7280', 
    textAlign: 'center', 
    lineHeight: 24, 
    marginBottom: 24, 
  },
  permissionButton: { paddingHorizontal: 32 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  analyzingContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24, 
    backgroundColor: '#f9fafb' 
  },
  analyzingTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#1f2937', 
    marginTop: 16, 
    marginBottom: 8, 
  },
  analyzingText: { 
    fontSize: 16, 
    color: '#6b7280', 
    textAlign: 'center', 
    lineHeight: 24, 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: 20, 
    paddingBottom: 10, 
    backgroundColor: 'rgba(0,0,0,0.3)', 
  },
  headerButton: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  headerTitle: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: 'white', 
  },
  guidelinesContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  guideline: { 
    width: 200, 
    height: 200, 
    borderWidth: 2, 
    borderColor: 'rgba(255,255,255,0.8)', 
    borderRadius: 100, 
    borderStyle: 'dashed', 
  },
  guidelinesText: { 
    fontSize: 16, 
    color: 'white', 
    textAlign: 'center', 
    marginTop: 20, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    borderRadius: 8, 
  },
  controls: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 40, 
    paddingVertical: 30, 
  },
  controlButton: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  captureButton: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: 'rgba(255,255,255,0.3)', 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 4, 
    borderColor: 'white', 
  },
  captureButtonInner: { 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    backgroundColor: '#2563eb', 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  instructionsContainer: { 
    backgroundColor: 'rgba(0,0,0,0.7)', 
    paddingHorizontal: 20, 
    paddingVertical: 16, 
  },
  instructionsTitle: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: 'white', 
    marginBottom: 8, 
  },
  instructionsText: { 
    fontSize: 12, 
    color: 'rgba(255,255,255,0.8)', 
    lineHeight: 18, 
  },
});
