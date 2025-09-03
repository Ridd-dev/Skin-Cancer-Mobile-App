import { ConfidenceChart } from '@/components/custom/ConfidenceChart';
import { RiskIndicator } from '@/components/custom/RiskIndicator';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { apiService } from '@/services/api';
import { AnalysisResult } from '@/types';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Share as ShareIcon } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AnalysisResultScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalysis = async () => {
      if (!id) {
        Alert.alert('Error', 'Invalid analysis ID');
        router.back();
        return;
      }

      try {
        const result = await apiService.getAnalysisById(id);
        if (!result) {
          Alert.alert('Error', 'Analysis not found');
          router.back();
          return;
        }
        setAnalysis(result);
      } catch (error) {
        console.error('Error loading analysis:', error);
        Alert.alert('Error', 'Failed to load analysis details');
        router.back();
      } finally {
        setLoading(false);
      }
    };

    loadAnalysis();
  }, [id]);

  const shareResults = async () => {
    if (!analysis) return;
    try {
      const message = `SkinGuard Analysis Results\n\nCondition: ${analysis.topPrediction.type.replace('_', ' ')}\nConfidence: ${Math.round(analysis.topPrediction.confidence * 100)}%\nRisk Level: ${analysis.topPrediction.riskLevel.toUpperCase()}\n\nRecommendations:\n${analysis.recommendations.join('\n')}`;
      await Share.share({ message, title: 'Skin Analysis Results' });
    } catch (err) {
      Alert.alert('Error', 'Failed to share results');
    }
  };

  const getRiskColor = () => {
    if (!analysis) return '#6b7280';
    switch (analysis.topPrediction.riskLevel) {
      case 'high': return '#dc2626';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.title}>Loading Analysis...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!analysis) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Analysis Not Found</Text>
          <Button
            onPress={() => router.back()}
            variant="outline"
          >
            Go Back
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analysis Results</Text>
        <TouchableOpacity onPress={shareResults} style={styles.shareButton}>
          <ShareIcon size={24} color="#1f2937" />
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {analysis.imageUri && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: analysis.imageUri }}
              style={styles.analysisImage}
              // defaultSource={require('@/assets/images/placeholder.png')}
            />
          </View>
        )}
        <Card style={styles.chartCard}>
          <Text style={styles.cardTitle}>Confidence Level</Text>
          <View style={styles.chartContainer}>
            <ConfidenceChart
              confidence={analysis.topPrediction.confidence}
              riskLevel={analysis.topPrediction.riskLevel}
            />
          </View>
        </Card>
        <Card style={styles.riskCard}>
          <Text style={styles.cardTitle}>Risk Assessment</Text>
          <View style={styles.riskContainer}>
            <RiskIndicator level={analysis.topPrediction.riskLevel} size="large" />
            <View style={styles.riskDetails}>
              <Text style={styles.conditionName}>
                {analysis.topPrediction.type.replace(/_/g, ' ').toUpperCase()}
              </Text>
              <Text style={[styles.riskText, { color: getRiskColor() }]}>
                {analysis.topPrediction.riskLevel.toUpperCase()} RISK
              </Text>
            </View>
          </View>
        </Card>
        <Card style={styles.predictionsCard}>
          <Text style={styles.cardTitle}>Detailed Analysis</Text>
          {Object.entries(analysis.predictions)
            .sort(([,a], [,b]) => b - a)
            .map(([key, value], index) => (
              <View key={index} style={styles.predictionRow}>
                <Text style={styles.predictionName}>
                  {key.replace(/_/g, ' ')}
                </Text>
                <Text style={styles.predictionValue}>
                  {Math.round(value * 100)}%
                </Text>
                <View style={styles.predictionBar}>
                  <View 
                    style={[
                      styles.predictionBarFill,
                      { width: `${value * 100}%` }
                    ]} 
                  />
                </View>
              </View>
            ))}
        </Card>
        <Card style={styles.recommendationsCard}>
          <Text style={styles.cardTitle}>Medical Recommendations</Text>
          {analysis.recommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <View style={styles.bulletPoint} />
              <Text style={styles.recommendationText}>{rec}</Text>
            </View>
          ))}
        </Card>
        <View style={styles.actionButtons}>
          <Button
            onPress={() => router.push('/camera')}
            style={styles.actionButton}
          >
            New Analysis
          </Button>
          <Button
            onPress={() => router.push('/(tabs)/history')}
            variant="outline"
            style={styles.actionButton}
          >
            View History
          </Button>
        </View>
        <Card style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ This analysis is for informational purposes only and should not replace
            professional medical advice. Always consult with a qualified healthcare
            provider for proper diagnosis and treatment.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', },
  backButton: { padding: 8, },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#1f2937', },
  shareButton: { padding: 8, },
  scrollView: { flex: 1, },
  imageContainer: { margin: 20, borderRadius: 12, overflow: 'hidden', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, },
  analysisImage: { width: '100%', height: 200, backgroundColor: '#f3f4f6', },
  chartCard: { margin: 20, marginTop: 0, },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 16, },
  chartContainer: { alignItems: 'center', paddingVertical: 10, },
  riskCard: { margin: 20, marginTop: 0, },
  riskContainer: { flexDirection: 'row', alignItems: 'center', },
  riskDetails: { marginLeft: 16, flex: 1, },
  conditionName: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 4, },
  riskText: { fontSize: 14, fontWeight: '600', },
  predictionsCard: { margin: 20, marginTop: 0, },
  predictionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, },
  predictionName: { fontSize: 14, color: '#4b5563', width: 120, textTransform: 'capitalize', },
  predictionValue: { fontSize: 14, fontWeight: '600', color: '#1f2937', width: 50, textAlign: 'right', },
  predictionBar: { flex: 1, height: 6, backgroundColor: '#e5e7eb', borderRadius: 3, marginLeft: 12, },
  predictionBarFill: { height: '100%', backgroundColor: '#2563eb', borderRadius: 3, },
  recommendationsCard: { margin: 20, marginTop: 0, },
  recommendationItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, },
  bulletPoint: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#2563eb', marginTop: 6, marginRight: 12, },
  recommendationText: { fontSize: 14, color: '#4b5563', lineHeight: 20, flex: 1, },
  actionButtons: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 10, gap: 12, },
  actionButton: { flex: 1, },
  disclaimer: { margin: 20, padding: 16, backgroundColor: '#fef3c7', borderLeftWidth: 4, borderLeftColor: '#f59e0b', },
  disclaimerText: { fontSize: 12, color: '#92400e', lineHeight: 16, },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1f2937', marginTop: 12, },
});
