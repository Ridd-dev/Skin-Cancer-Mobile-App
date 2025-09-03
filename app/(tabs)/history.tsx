import { RiskIndicator } from '@/components/custom/RiskIndicator';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { apiService } from '@/services/api';
import { HistoryItem } from '@/types';
import { router, useFocusEffect } from 'expo-router';
import { Calendar, Trash2 } from 'lucide-react-native';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadHistory = async () => {
    try {
      const historyData = await apiService.getAnalysisHistory();
      setHistory(historyData);
    } catch (err) {
      console.error('Error loading history:', err);
      Alert.alert('Error', 'Failed to load analysis history');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadHistory();
  };

  const deleteItem = (id: string) => {
    Alert.alert(
      'Delete Analysis',
      'Are you sure you want to delete this analysis?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setHistory(prev => prev.filter(item => item.id !== id));
            } catch (error) {
              Alert.alert('Error', 'Failed to delete analysis');
            }
          },
        },
      ]
    );
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getDisplayName = (type: string) =>
    type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const renderHistoryItem = ({ item }: { item: HistoryItem }) => (
    <Card style={styles.historyCard}>
      <TouchableOpacity
        onPress={() => router.push(`/analysis/${item.id}`)}
        style={styles.cardContent}
      >
        <View style={styles.cardHeader}>
          {item.imageUri ? (
            <Image
              source={{ uri: item.imageUri }}
              style={styles.thumbnail}
              // defaultSource={require('../../../assets/images/placeholder.png')}
            />
          ) : (
            <View style={[styles.thumbnail, styles.placeholderThumbnail]}>
              <Text style={styles.placeholderText}>No Image</Text>
            </View>
          )}
          <View style={styles.cardInfo}>
            <Text style={styles.conditionName}>
              {getDisplayName(item.topPrediction.type)}
            </Text>
            <Text style={styles.confidence}>
              {Math.round(item.topPrediction.confidence * 100)}% confidence
            </Text>
            <Text style={styles.timestamp}>{formatDate(item.timestamp)}</Text>
          </View>
          <View style={styles.cardActions}>
            <RiskIndicator level={item.topPrediction.riskLevel} size="small" />
            <TouchableOpacity
              onPress={() => deleteItem(item.id)}
              style={styles.deleteButton}
            >
              <Trash2 size={20} color="#dc2626" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Calendar size={64} color="#9ca3af" />
      <Text style={styles.emptyTitle}>No Analysis History</Text>
      <Text style={styles.emptySubtitle}>
        Your skin analyses will appear here after you take photos.
      </Text>
      <Button
        onPress={() => router.push('/camera')}
        style={styles.emptyButton}
      >
        Start Analysis
      </Button>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.title}>Loading History...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analysis History</Text>
        {history.length > 0 && (
          <Text style={styles.headerSubtitle}>
            {history.length} analysis{history.length !== 1 ? 'es' : ''}
          </Text>
        )}
      </View>
      <FlatList
        data={history}
        renderItem={renderHistoryItem}
        keyExtractor={item => item.id}
        contentContainerStyle={history.length === 0 ? styles.emptyContainer : styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { paddingHorizontal: 20, paddingVertical: 20, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1f2937', marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: '#6b7280', },
  listContainer: { paddingHorizontal: 20, paddingTop: 20, },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', },
  historyCard: { marginBottom: 16, padding: 0, },
  cardContent: { padding: 16, },
  cardHeader: { flexDirection: 'row', alignItems: 'center', },
  thumbnail: { width: 60, height: 60, borderRadius: 8, backgroundColor: '#f3f4f6', marginRight: 16, },
  placeholderThumbnail: { justifyContent: 'center', alignItems: 'center', },
  placeholderText: { fontSize: 10, color: '#9ca3af', textAlign: 'center', },
  cardInfo: { flex: 1, },
  conditionName: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 4, },
  confidence: { fontSize: 14, color: '#4b5563', marginBottom: 2, },
  timestamp: { fontSize: 12, color: '#9ca3af', },
  cardActions: { alignItems: 'center', gap: 8, },
  deleteButton: { padding: 8, },
  emptyState: { alignItems: 'center', paddingHorizontal: 40, paddingVertical: 60, },
  emptyTitle: { fontSize: 20, fontWeight: '600', color: '#1f2937', marginTop: 16, marginBottom: 8, },
  emptySubtitle: { fontSize: 16, color: '#6b7280', textAlign: 'center', lineHeight: 24, marginBottom: 24, },
  emptyButton: { paddingHorizontal: 32, },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, },
  title: { fontSize: 16, color: '#1f2937', marginTop: 12, },
});
