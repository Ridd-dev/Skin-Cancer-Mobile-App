import { AnalysisResult, User } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const getBaseUrl = () => {
  if (__DEV__) {
    if (Platform.OS === 'android') {
      return 'https://bb49d25296cf.ngrok-free.app'; // Android emulator
    } else if (Platform.OS === 'ios') {
      return 'https://bb49d25296cf.ngrok-free.app'; //iOS simulator
    }
    // For physical devices
    return 'https://bb49d25296cf.ngrok-free.app';
  }
  return 'https://bb49d25296cf.ngrok-free.app'; // Production URL
};

const BASE_URL = getBaseUrl();

class ApiService {
  private async getAuthToken(): Promise<string | null> {
    return await AsyncStorage.getItem('@auth_token');
  }

  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<Response> {
    console.log(`Making request to: ${BASE_URL}${endpoint}`); // Debug log
    
    const token = await this.getAuthToken();

    let inputHeaders: Record<string, string>;
    if (!options.headers) {
      inputHeaders = {};
    } else if (options.headers instanceof Headers) {
      inputHeaders = {};
      (options.headers as Headers).forEach((v, k) => { inputHeaders[k] = v });
    } else {
      inputHeaders = options.headers as Record<string, string>;
    }

    const defaultHeaders: Record<string, string> = {};

    const isMultipart = inputHeaders['Content-Type']?.includes('multipart') || 
                       (options.body instanceof FormData);

    if (!isMultipart) {
      defaultHeaders['Content-Type'] = 'application/json';
    }

    if (token && !isMultipart) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    } else if (token && isMultipart) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...inputHeaders,
      },
    };

    if (options.body instanceof FormData && config.headers) {
      delete (config.headers as any)['Content-Type'];
    }

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, config);
      console.log(`Response status for ${endpoint}:`, response.status); // Debug log
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ msg: 'Network error' }));
        console.log('Error response:', errorData); // Debug log
        throw new Error(errorData.msg || `HTTP ${response.status}`);
      }
      return response;
    } catch (error) {
      console.error('Fetch error:', error); // Debug log
      throw error;
    }
  }

  async signup(email: string, password: string, name: string): Promise<{ user: User; token: string }> {
    const response = await this.makeRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
    const signupData = await response.json();
    console.log('Signup response:', signupData); // Debug log
    
    return this.login(email, password);
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    console.log('Attempting login...'); // Debug log
    
    const response = await this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    const loginData = await response.json();
    console.log('Login response:', loginData); // Debug log
    
    if (!loginData.access_token) {
      throw new Error('No access token received from login');
    }

    await AsyncStorage.setItem('@auth_token', loginData.access_token);

    const userResponse = await this.makeRequest('/auth/me');
    const userData = await userResponse.json();
    console.log('User data response:', userData); // Debug log

    return {
      user: {
        id: userData._id,
        email: userData.email,
        name: userData.name || 'User',
        createdAt: userData.created_at || new Date().toISOString(),
        avatar: userData.avatar,
        medicalHistory: userData.medical_history || [],
      },
      token: loginData.access_token,
    };
  }

  async analyzeImage(imageUri: string): Promise<AnalysisResult> {
    console.log('Starting image analysis for URI:', imageUri);
    
    const formData = new FormData();
    
    const uriParts = imageUri.split('.');
    const fileType = uriParts[uriParts.length - 1].toLowerCase();
    
    formData.append('file', {
      uri: imageUri,
      name: `skin_analysis.${fileType}`,
      type: `image/${fileType === 'jpg' ? 'jpeg' : fileType}`,
    } as any);

    console.log('Sending FormData to /api/predict');
    
    try {
      const response = await this.makeRequest('/api/predict', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      console.log('Prediction response:', data); // Debug log
      
      return {
        id: data.id,
        timestamp: data.timestamp,
        imageUri: imageUri, // Keep original URI for local display
        predictions: {
          melanoma: data.predictions.melanoma || 0,
          melanocytic_nevus: data.predictions.melanocytic_nevus || 0,
          basal_cell_carcinoma: data.predictions.basal_cell_carcinoma || 0,
          actinic_keratosis: data.predictions.actinic_keratosis || 0,
          benign_keratosis: data.predictions.benign_keratosis || 0,
          dermatofibroma: data.predictions.dermatofibroma || 0,
          vascular_lesion: data.predictions.vascular_lesion || 0,
        },
        topPrediction: data.topPrediction,
        recommendations: data.recommendations || [],
      };
    } catch (error) {
      console.error('Image analysis failed:', error);
      throw new Error('Failed to analyze image. Please check your connection and try again.');
    }
  }

  async getAnalysisHistory(): Promise<AnalysisResult[]> {
    const response = await this.makeRequest('/api/history');
    const data = await response.json();
    console.log('History response:', data); // Debug log
    
    return data.map((item: any) => ({
      id: item.id,
      timestamp: item.timestamp,
      imageUri: item.imageUri ? `${BASE_URL}${item.imageUri}` : '', // Fixed: empty string instead of null
      predictions: {
        melanoma: item.predictions?.melanoma || 0,
        melanocytic_nevus: item.predictions?.melanocytic_nevus || 0,
        basal_cell_carcinoma: item.predictions?.basal_cell_carcinoma || 0,
        actinic_keratosis: item.predictions?.actinic_keratosis || 0,
        benign_keratosis: item.predictions?.benign_keratosis || 0,
        dermatofibroma: item.predictions?.dermatofibroma || 0,
        vascular_lesion: item.predictions?.vascular_lesion || 0,
      },
      topPrediction: item.topPrediction,
      recommendations: item.recommendations || [],
    }));
  }

  async getAnalysisById(id: string): Promise<AnalysisResult> {
    const response = await this.makeRequest(`/api/history/${id}`);
    const data = await response.json();
    
    return {
      id: data.id,
      timestamp: data.timestamp,
      imageUri: data.imageUri ? `${BASE_URL}${data.imageUri}` : '', 
      predictions: {
        melanoma: data.predictions?.melanoma || 0,
        melanocytic_nevus: data.predictions?.melanocytic_nevus || 0,
        basal_cell_carcinoma: data.predictions?.basal_cell_carcinoma || 0,
        actinic_keratosis: data.predictions?.actinic_keratosis || 0,
        benign_keratosis: data.predictions?.benign_keratosis || 0,
        dermatofibroma: data.predictions?.dermatofibroma || 0,
        vascular_lesion: data.predictions?.vascular_lesion || 0,
      },
      topPrediction: data.topPrediction,
      recommendations: data.recommendations || [],
    };
  }

  async logout(): Promise<void> {
    try {
      await this.makeRequest('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.log('Logout error (ignored):', error);
    } finally {
      await AsyncStorage.removeItem('@auth_token');
    }
  }
}

export const apiService = new ApiService();
