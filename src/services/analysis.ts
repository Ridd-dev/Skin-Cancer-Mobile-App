import { AnalysisResult } from '@/types';
import { apiService } from './api';
import { StorageService } from './storage';

export const AnalysisService = {
  async analyzeImage(imageUri: string): Promise<AnalysisResult> {
    try {
      const result = await apiService.analyzeImage(imageUri);
      await StorageService.saveAnalysisToHistory(result);
      return result;
    } catch (error) {
      console.error('Analysis error:', error);
      throw new Error('Failed to analyze image. Please check your connection and try again.');
    }
  },

  async getHistory(): Promise<AnalysisResult[]> {
    try {
      const apiHistory = await apiService.getAnalysisHistory();
      await StorageService.setAnalysisHistory(apiHistory);
      return apiHistory;
    } catch (error) {
      console.error('Failed to fetch history from API, using local:', error);
      return await StorageService.getAnalysisHistory();
    }
  },

  async getAnalysisById(id: string): Promise<AnalysisResult | null> {
    try {
      return await apiService.getAnalysisById(id);
    } catch (error) {
      console.error('Failed to fetch analysis by ID:', error);
      const history = await StorageService.getAnalysisHistory();
      return history.find(item => item.id === id) || null;
    }
  },

  async deleteAnalysis(id: string): Promise<void> {
    await StorageService.deleteAnalysisFromHistory(id);
  }
};
