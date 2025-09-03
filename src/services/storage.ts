import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AnalysisResult, HistoryItem } from '../types';

const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth_token',
  USER_DATA: '@user_data',
  ANALYSIS_HISTORY: '@analysis_history',
  APP_SETTINGS: '@app_settings',
};

export const StorageService = {
  async setAuthToken(token: string): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },

  async getAuthToken(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  async removeAuthToken(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  async setUserData(user: User): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
  },

  async getUserData(): Promise<User | null> {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  },

  async removeUserData(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
  },

  async saveAnalysisToHistory(analysis: AnalysisResult): Promise<void> {
    const history = await this.getAnalysisHistory();
    const newHistory = [analysis, ...history];
    await AsyncStorage.setItem(STORAGE_KEYS.ANALYSIS_HISTORY, JSON.stringify(newHistory));
  },

  async getAnalysisHistory(): Promise<HistoryItem[]> {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.ANALYSIS_HISTORY);
    return data ? JSON.parse(data) : [];
  },

  async setAnalysisHistory(history: HistoryItem[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.ANALYSIS_HISTORY, JSON.stringify(history));
  },

  async deleteAnalysisFromHistory(id: string): Promise<void> {
    const history = await this.getAnalysisHistory();
    const newHistory = history.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEYS.ANALYSIS_HISTORY, JSON.stringify(newHistory));
  },

  async clearAllData(): Promise<void> {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.AUTH_TOKEN,
      STORAGE_KEYS.USER_DATA,
      STORAGE_KEYS.ANALYSIS_HISTORY,
      STORAGE_KEYS.APP_SETTINGS,
    ]);
  },
};
