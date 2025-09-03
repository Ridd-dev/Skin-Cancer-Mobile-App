import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookOpen, AlertTriangle, Eye, Shield, Heart } from 'lucide-react-native';
import { Card } from '@/components/ui/Card';
import { RiskIndicator } from '@/components/custom/RiskIndicator';
import { lesionTypes } from '@/assets/mockData/lesionTypes';
import { LesionType } from '@/types';

const abcdeGuide = [
  {
    letter: 'A',
    term: 'Asymmetry',
    description: 'One half of the mole does not match the other half.',
  },
  {
    letter: 'B',
    term: 'Border',
    description: 'The edges are irregular, ragged, notched, or blurred.',
  },
  {
    letter: 'C',
    term: 'Color',
    description: 'Color is not uniform throughout or has shades of tan, brown, black, red, white, or blue.',
  },
  {
    letter: 'D',
    term: 'Diameter',
    description: 'Larger than 6mm (about the size of a pencil eraser).',
  },
  {
    letter: 'E',
    term: 'Evolution',
    description: 'The mole is changing in size, shape, color, elevation, or bleeding.',
  },
];

const preventionTips = [
  'Use sunscreen with SPF 30+ every day, even on cloudy days',
  'Seek shade during peak sun hours (10 AM - 4 PM)',
  'Wear protective clothing including wide-brimmed hats',
  'Avoid tanning beds and sun lamps completely',
  'Perform monthly self-examinations of your skin',
  'Schedule annual skin checks with a dermatologist',
  'Stay hydrated and maintain healthy skin habits',
];

const warningSignsForDoctor = [
  'New growths or moles that appear after age 30',
  'Changes in existing moles (size, color, texture)',
  'Moles that bleed, itch, or become tender',
  'Sores that don\'t heal within 2-3 weeks',
  'Family history of melanoma or skin cancer',
  'Multiple atypical moles or freckles',
  'Previous history of skin cancer',
];

export default function EducationScreen() {
  const renderLesionType = (lesion: LesionType) => (
    <Card key={lesion.id} style={styles.lesionCard}>
      <View style={styles.lesionHeader}>
        <Text style={styles.lesionName}>{lesion.displayName}</Text>
        <RiskIndicator level={lesion.riskLevel} size="small" />
      </View>
      <Text style={styles.lesionDescription}>{lesion.description}</Text>
    </Card>
  );

  const renderAbcdeItem = (item: typeof abcdeGuide[0]) => (
    <View key={item.letter} style={styles.abcdeItem}>
      <View style={styles.abcdeLetter}>
        <Text style={styles.abcdeLetterText}>{item.letter}</Text>
      </View>
      <View style={styles.abcdeContent}>
        <Text style={styles.abcdeTerm}>{item.term}</Text>
        <Text style={styles.abcdeDescription}>{item.description}</Text>
      </View>
    </View>
  );

  const renderPreventionTip = (tip: string, index: number) => (
    <View key={index} style={styles.tipItem}>
      <View style={styles.tipBullet} />
      <Text style={styles.tipText}>{tip}</Text>
    </View>
  );

  const renderWarningSign = (sign: string, index: number) => (
    <View key={index} style={styles.warningItem}>
      <AlertTriangle size={16} color="#dc2626" style={styles.warningIcon} />
      <Text style={styles.warningText}>{sign}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <BookOpen size={32} color="#2563eb" />
          <Text style={styles.headerTitle}>Skin Health Education</Text>
          <Text style={styles.headerSubtitle}>
            Learn about skin cancer types, prevention, and when to see a doctor.
          </Text>
        </View>

        {/* Skin Cancer Types */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skin Cancer Types</Text>
          <Text style={styles.sectionSubtitle}>
            Understanding the 7 main types from the HAM10000 dataset:
          </Text>
          {lesionTypes.map(renderLesionType)}
        </View>

        {/* ABCDE Guide */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Eye size={24} color="#2563eb" />
            <Text style={styles.sectionTitle}>ABCDE Self-Examination Guide</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Use this guide to check your moles monthly:
          </Text>
          <Card style={styles.abcdeCard}>
            {abcdeGuide.map(renderAbcdeItem)}
          </Card>
        </View>

        {/* Prevention Tips */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Shield size={24} color="#10b981" />
            <Text style={styles.sectionTitle}>Prevention Tips</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Protect your skin with these daily habits:
          </Text>
          <Card style={styles.tipsCard}>
            {preventionTips.map(renderPreventionTip)}
          </Card>
        </View>

        {/* When to See a Doctor */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Heart size={24} color="#dc2626" />
            <Text style={styles.sectionTitle}>When to See a Doctor</Text>
          </View>
          <Text style={styles.sectionSubtitle}>
            Consult a dermatologist immediately if you notice:
          </Text>
          <Card style={styles.warningCard}>
            {warningSignsForDoctor.map(renderWarningSign)}
          </Card>
        </View>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ This information is for educational purposes only and should not replace professional medical advice. Always consult with a qualified healthcare provider for proper diagnosis and treatment.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    backgroundColor: '#ffffff',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 16,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 8,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 16,
    lineHeight: 24,
  },
  lesionCard: {
    marginBottom: 12,
  },
  lesionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  lesionName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  lesionDescription: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  abcdeCard: {
    padding: 20,
  },
  abcdeItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  abcdeLetter: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  abcdeLetterText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  abcdeContent: {
    flex: 1,
  },
  abcdeTerm: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  abcdeDescription: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
  },
  tipsCard: {
    padding: 20,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
    marginTop: 6,
    marginRight: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    flex: 1,
  },
  warningCard: {
    padding: 20,
    backgroundColor: '#fef2f2',
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  warningItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  warningIcon: {
    marginTop: 2,
    marginRight: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#7f1d1d',
    lineHeight: 20,
    flex: 1,
  },
  disclaimer: {
    margin: 20,
    padding: 16,
    backgroundColor: '#fef3c7',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  disclaimerText: {
    fontSize: 12,
    color: '#92400e',
    lineHeight: 16,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});
