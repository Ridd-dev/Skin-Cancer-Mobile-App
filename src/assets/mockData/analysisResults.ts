import { AnalysisResult } from '@/types';

export const mockAnalysisResults: AnalysisResult[] = [
  {
    id: 'analysis_001',
    timestamp: '2025-01-25T10:30:00Z',
    imageUri: 'https://via.placeholder.com/300',
    predictions: {
      melanoma: 0.12,
      melanocytic_nevus: 0.65,
      basal_cell_carcinoma: 0.15,
      actinic_keratosis: 0.04,
      benign_keratosis: 0.02,
      dermatofibroma: 0.01,
      vascular_lesion: 0.01,
    },
    topPrediction: {
      type: 'melanocytic_nevus',
      confidence: 0.65,
      riskLevel: 'low',
    },
    recommendations: [
      'This appears to be a common mole (nevus)',
      'Monitor for any changes in size, shape, or color',
      'Schedule routine skin check-up annually',
    ],
  },
  {
    id: 'analysis_002',
    timestamp: '2025-01-24T14:20:00Z',
    imageUri: 'https://via.placeholder.com/300',
    predictions: {
      melanoma: 0.78,
      melanocytic_nevus: 0.08,
      basal_cell_carcinoma: 0.06,
      actinic_keratosis: 0.04,
      benign_keratosis: 0.02,
      dermatofibroma: 0.01,
      vascular_lesion: 0.01,
    },
    topPrediction: {
      type: 'melanoma',
      confidence: 0.78,
      riskLevel: 'high',
    },
    recommendations: [
      'High probability of melanoma detected',
      'Seek immediate consultation with a dermatologist',
      'Do not delay medical evaluation',
      'Bring this analysis report to your appointment',
    ],
  },
  {
    id: 'analysis_003',
    timestamp: '2025-01-23T09:15:00Z',
    imageUri: 'https://via.placeholder.com/300',
    predictions: {
      melanoma: 0.05,
      melanocytic_nevus: 0.1,
      basal_cell_carcinoma: 0.68,
      actinic_keratosis: 0.12,
      benign_keratosis: 0.03,
      dermatofibroma: 0.01,
      vascular_lesion: 0.01,
    },
    topPrediction: {
      type: 'basal_cell_carcinoma',
      confidence: 0.68,
      riskLevel: 'medium',
    },
    recommendations: [
      'Possible basal cell carcinoma detected',
      'Schedule an appointment with a dermatologist within 2-4 weeks',
      'Treatment is typically straightforward when caught early',
      'Continue sun protection measures',
    ],
  },
];
