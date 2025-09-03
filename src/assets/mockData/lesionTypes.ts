import { LesionType } from '@/types';

export const lesionTypes: LesionType[] = [
  {
    id: 'melanoma',
    name: 'melanoma',
    displayName: 'Melanoma',
    description:
      'The most serious type of skin cancer that develops from melanocytes. Early detection is crucial for successful treatment.',
    riskLevel: 'high',
  },
  {
    id: 'melanocytic_nevus',
    name: 'melanocytic_nevus',
    displayName: 'Melanocytic Nevus',
    description:
      'Common benign moles formed by melanocytes. Usually harmless but should be monitored for changes.',
    riskLevel: 'low',
  },
  {
    id: 'basal_cell_carcinoma',
    name: 'basal_cell_carcinoma',
    displayName: 'Basal Cell Carcinoma',
    description:
      'The most common form of skin cancer. Rarely spreads but requires treatment to prevent local damage.',
    riskLevel: 'medium',
  },
  {
    id: 'actinic_keratosis',
    name: 'actinic_keratosis',
    displayName: 'Actinic Keratosis',
    description:
      'Precancerous rough, scaly patches caused by sun damage. May develop into squamous cell carcinoma if untreated.',
    riskLevel: 'medium',
  },
  {
    id: 'benign_keratosis',
    name: 'benign_keratosis',
    displayName: 'Benign Keratosis',
    description:
      'Non-cancerous skin growths including seborrheic keratoses. Generally harmless but may be removed for cosmetic reasons.',
    riskLevel: 'low',
  },
  {
    id: 'dermatofibroma',
    name: 'dermatofibroma',
    displayName: 'Dermatofibroma',
    description:
      'Common benign skin nodules often found on legs. Harmless but can be removed if bothersome.',
    riskLevel: 'low',
  },
  {
    id: 'vascular_lesion',
    name: 'vascular_lesion',
    displayName: 'Vascular Lesion',
    description:
      'Benign skin lesions involving blood vessels, including angiomas and hemangiomas. Usually harmless.',
    riskLevel: 'low',
  },
];
