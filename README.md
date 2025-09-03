# SkinGuard - AI-Powered Skin Cancer Detection App

A comprehensive React Native mobile application for skin cancer recognition using AI technology. Built for MSc Software Engineering project with professional medical-grade UI/UX.

## 🎯 Overview

SkinGuard is a mobile application that helps users analyze skin lesions using AI technology. The app provides instant analysis of skin photos, tracks analysis history, offers educational content about skin health, and includes user profile management.

## ✨ Features

### 🔐 Authentication System

- Email/password login and registration
- Password reset functionality
- Secure token storage with AsyncStorage
- Protected routes with authentication context

### 📸 Image Capture & Analysis

- Camera integration with expo-camera
- Gallery image picker with expo-image-picker
- Image preview with zoom capability
- Mock AI analysis with confidence scores
- Real-time analysis loading states

### 📊 Analysis Results

- Confidence chart showing classification probabilities
- Risk level indicators (Low/Medium/High) with color coding
- Detailed breakdown of all 7 lesion type probabilities:
  - Melanoma
  - Melanocytic nevus
  - Basal cell carcinoma
  - Actinic keratosis
  - Benign keratosis
  - Dermatofibroma
  - Vascular lesion
- Medical recommendations based on results
- Save to history and share functionality

### 📚 History Management

- Chronological list of past analyses
- Thumbnail previews with key information
- Search and filter functionality
- Swipe to delete with confirmation
- Export and share analysis results

### 🎓 Educational Content

- Information about 7 skin cancer types from HAM10000 dataset
- ABCDE guide for self-examination
- Prevention tips and sun protection advice
- When to see a doctor guidelines
- Interactive expandable content sections

### 👤 User Profile Management

- Profile screen with editable information
- User statistics dashboard
- Settings management (notifications, theme, language)
- Medical history tracking
- Secure logout and data clearing

## 🛠 Technical Stack

- **Framework**: React Native with Expo SDK 53
- **UI Library**: react-native-reusables
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Context API with useReducer
- **Storage**: AsyncStorage for local data persistence
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Icons**: Lucide React Native
- **Charts**: React Native SVG for custom components

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm start
   ```

3. **Run on specific platforms**
   ```bash
   npm run ios     # iOS Simulator
   npm run android # Android Emulator
   npm run web     # Web browser
   ```

### Demo Credentials

For testing the app, use these demo credentials:

- **Email**: test@example.com
- **Password**: password123

## 📱 App Features

### Color Scheme

- **Primary**: #2563eb (Professional blue)
- **High Risk**: #dc2626 (Red)
- **Medium Risk**: #f59e0b (Orange)
- **Low Risk**: #10b981 (Green)
- **Neutral grays**: For text and backgrounds

### Navigation Structure

```
- Auth Stack (Login, Sign Up, Forgot Password)
- Main Tab Navigator
  - Home (quick scan button, recent analysis)
  - History (past analyses with search)
  - Education (learning resources)
  - Profile (user management)
- Modal Screens
  - Camera/Analysis flow
  - Detailed Results
```

## 🔒 Security & Privacy

- Secure token storage using AsyncStorage
- No actual medical images stored in plain format
- App-level privacy considerations implemented
- Comprehensive disclaimer about medical advice
- HIPAA-compliant ready architecture

## 🧪 Testing

The app includes comprehensive mock data for testing:

- Mock analysis results with various risk levels
- Simulated API delays for realistic user experience
- Demo user account with pre-populated data
- Educational content covering all lesion types

## 🔄 Future Enhancements

- Integration with real ML backend API
- Push notifications for appointment reminders
- Telemedicine consultation booking
- Advanced image preprocessing
- Multi-language support
- Cloud data synchronization
- Healthcare provider integration

## ⚠️ Important Disclaimer

This application is designed for educational and supplementary purposes only. It is not intended to replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for proper medical evaluation and treatment decisions.

## 📄 License

This project is part of an academic MSc Software Engineering program and is intended for educational purposes.

---

**Built with ❤️ using React Native and Expo**
