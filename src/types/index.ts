export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
  medicalHistory?: string[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export type RiskLevel = 'low' | 'medium' | 'high';

export interface LesionType {
  id: string;
  name: string;
  displayName: string;
  description: string;
  riskLevel: RiskLevel;
}

export interface PredictionResult {
  type: string;
  confidence: number;
  riskLevel: RiskLevel;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  imageUri: string;
  predictions: {
    melanoma: number;
    melanocytic_nevus: number;
    basal_cell_carcinoma: number;
    actinic_keratosis: number;
    benign_keratosis: number;
    dermatofibroma: number;
    vascular_lesion: number;
  };
  topPrediction: PredictionResult;
  recommendations: string[];
}

export interface HistoryItem extends AnalysisResult {
  notes?: string;
  isFavorite?: boolean;
}
