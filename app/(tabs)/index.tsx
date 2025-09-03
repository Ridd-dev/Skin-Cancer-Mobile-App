import { RiskIndicator } from '@/components/custom/RiskIndicator';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';
import { apiService } from '@/services/api';
import { HistoryItem } from '@/types';
import { router, useFocusEffect } from 'expo-router';
import {
  BookOpen,
  Camera,
  History,
  TrendingUp,
  User,
} from 'lucide-react-native';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { user } = useAuth();
  const [recentAnalyses, setRecentAnalyses] = useState<HistoryItem[]>([]);
  const [totalScans, setTotalScans] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadRecentAnalyses = async () => {
    try {
      const history = await apiService.getAnalysisHistory();
      setRecentAnalyses(history.slice(0, 3));
      setTotalScans(history.length);
    } catch (error) {
      console.error('Error loading recent analyses:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRecentAnalyses();
    }, [])
  );

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return diffInHours < 1 ? 'Just now' : `${Math.floor(diffInHours)}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    }
  };

  const getDisplayName = (type: string) =>
    type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const quickActions = [
    {
      title: 'Take Photo',
      subtitle: 'Analyze skin lesion',
      icon: Camera,
      color: '#2563eb',
      onPress: () => router.push('/camera'),
    },
    {
      title: 'View History',
      subtitle: `${totalScans} total scans`,
      icon: History,
      color: '#059669',
      onPress: () => router.push('/(tabs)/history'),
    },
    {
      title: 'Learn More',
      subtitle: 'Skin health guide',
      icon: BookOpen,
      color: '#7c3aed',
      onPress: () => router.push('/(tabs)/education'),
    },
  ];

  const renderQuickAction = (action: typeof quickActions[0], index: number) => (
    <TouchableOpacity
      key={index}
      style={styles.quickActionCard}
      onPress={action.onPress}
    >
      <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
        <action.icon size={24} color="white" />
      </View>
      <View style={styles.quickActionContent}>
        <Text style={styles.quickActionTitle}>{action.title}</Text>
        <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderRecentAnalysis = (item: HistoryItem, index: number) => (
    <TouchableOpacity
      key={index}
      onPress={() => router.push(`/analysis/${item.id}`)}
      style={styles.recentAnalysisCard}
    >
      {item.imageUri ? (
        <Image
          source={{ uri: item.imageUri }}
          style={styles.recentAnalysisImage}
          // defaultSource={require('../../../assets/images/placeholder.png')}
        />
      ) : (
        <View style={[styles.recentAnalysisImage, styles.placeholderImage]}>
          <Text style={styles.placeholderText}>📷</Text>
        </View>
      )}
      <View style={styles.recentAnalysisContent}>
        <Text style={styles.recentAnalysisCondition}>
          {getDisplayName(item.topPrediction.type)}
        </Text>
        <Text style={styles.recentAnalysisConfidence}>
          {Math.round(item.topPrediction.confidence * 100)}% confidence
        </Text>
        <Text style={styles.recentAnalysisDate}>{formatDate(item.timestamp)}</Text>
      </View>
      <RiskIndicator level={item.topPrediction.riskLevel} size="small" />
    </TouchableOpacity>
  );

  const getMembershipDuration = () => {
    if (!user?.createdAt) return 'New member';
    const joinDate = new Date(user.createdAt);
    const now = new Date();
    const monthsDiff = (now.getFullYear() - joinDate.getFullYear()) * 12 +
      (now.getMonth() - joinDate.getMonth());

    if (monthsDiff < 1) return 'New member';
    if (monthsDiff < 12) return `${monthsDiff} month${monthsDiff > 1 ? 's' : ''}`;
    const years = Math.floor(monthsDiff / 12);
    return `${years} year${years > 1 ? 's' : ''}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good day,</Text>
            <Text style={styles.userName}>
              {user?.name?.split(' ')[0] || 'User'}
            </Text>
          </View>
          <View style={styles.userAvatar}>
            <User size={24} color="#2563eb" />
          </View>
        </View>
        <View style={styles.statsSection}>
          <View style={styles.statsRow}>
            <Card style={styles.statCard}>
              <TrendingUp size={24} color="#2563eb" />
              <Text style={styles.statNumber}>{totalScans}</Text>
              <Text style={styles.statLabel}>Total Scans</Text>
            </Card>
            <Card style={styles.statCard}>
              <User size={24} color="#059669" />
              <Text style={styles.statNumber}>{getMembershipDuration()}</Text>
              <Text style={styles.statLabel}>Member Since</Text>
            </Card>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map(renderQuickAction)}
          </View>
        </View>
        <View style={styles.ctaSection}>
          <Card style={styles.ctaCard}>
            <Camera size={48} color="#2563eb" style={styles.ctaIcon} />
            <Text style={styles.ctaTitle}>Ready for Your Next Scan?</Text>
            <Text style={styles.ctaSubtitle}>
              Take a photo of any skin lesion for instant AI-powered analysis
            </Text>
            <Button
              onPress={() => router.push('/camera')}
              style={styles.ctaButton}
            >
              Start Analysis
            </Button>
          </Card>
        </View>
        {loading ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Analyses</Text>
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#2563eb" />
              <Text style={styles.loadingText}>Loading recent analyses...</Text>
            </View>
          </View>
        ) : recentAnalyses.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Analyses</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/history')}>
                <Text style={styles.sectionAction}>View All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.recentAnalysesList}>
              {recentAnalyses.map(renderRecentAnalysis)}
            </View>
          </View>
        )}
        <View style={styles.section}>
          <Card style={styles.healthTipCard}>
            <Text style={styles.healthTipTitle}>💡 Daily Health Tip</Text>
            <Text style={styles.healthTipText}>
              Perform a monthly self-examination of your skin. Look for any new or
              changing moles using the ABCDE guide in the Education section.
            </Text>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', },
  scrollView: { flex: 1, },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 24, backgroundColor: '#ffffff', },
  greeting: { fontSize: 16, color: '#6b7280', marginBottom: 4, },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#1f2937', },
  userAvatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#dbeafe', justifyContent: 'center', alignItems: 'center', },
  statsSection: { paddingHorizontal: 20, paddingTop: 20, },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, },
  statCard: { flex: 1, alignItems: 'center', paddingVertical: 20, },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginTop: 8, marginBottom: 4, textAlign: 'center', },
  statLabel: { fontSize: 12, color: '#6b7280', textAlign: 'center', },
  section: { paddingHorizontal: 20, paddingTop: 24, },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 16, },
  sectionAction: { fontSize: 14, color: '#2563eb', fontWeight: '600', },
  quickActionsGrid: { gap: 12, },
  quickActionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 12, padding: 16, marginBottom: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2, },
  quickActionIcon: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 16, },
  quickActionContent: { flex: 1, },
  quickActionTitle: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 2, },
  quickActionSubtitle: { fontSize: 14, color: '#6b7280', },
  ctaSection: { paddingHorizontal: 20, paddingTop: 24, },
  ctaCard: { alignItems: 'center', paddingVertical: 32, backgroundColor: '#f8fafc', borderWidth: 2, borderColor: '#e2e8f0', borderStyle: 'dashed', },
  ctaIcon: { marginBottom: 16, },
  ctaTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 8, textAlign: 'center', },
  ctaSubtitle: { fontSize: 14, color: '#6b7280', textAlign: 'center', marginBottom: 24, paddingHorizontal: 20, lineHeight: 20, },
  ctaButton: { paddingHorizontal: 32, },
  loadingContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: 20, },
  loadingText: { marginLeft: 12, fontSize: 14, color: '#6b7280', },
  recentAnalysesList: { gap: 12, },
  recentAnalysisCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 12, padding: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2, },
  recentAnalysisImage: { width: 50, height: 50, borderRadius: 8, backgroundColor: '#f3f4f6', marginRight: 12, },
  placeholderImage: { justifyContent: 'center', alignItems: 'center', },
  placeholderText: { fontSize: 20, },
  recentAnalysisContent: { flex: 1, },
  recentAnalysisCondition: { fontSize: 14, fontWeight: '600', color: '#1f2937', marginBottom: 2, },
  recentAnalysisConfidence: { fontSize: 12, color: '#6b7280', marginBottom: 2, },
  recentAnalysisDate: { fontSize: 11, color: '#9ca3af', },
  healthTipCard: { backgroundColor: '#ecfdf5', borderLeftWidth: 4, borderLeftColor: '#10b981', },
  healthTipTitle: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 8, },
  healthTipText: { fontSize: 14, color: '#4b5563', lineHeight: 20, },
});
