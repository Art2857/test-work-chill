import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { type Mood, moodOptions, generateAffirmation } from '@/utils/aiMock';

export default function MoodScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [affirmation, setAffirmation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleMoodSelect = async (mood: Mood) => {
    setSelectedMood(mood);
    setAffirmation(null);
    setLoading(true);
    try {
      const text = await generateAffirmation(mood);
      setAffirmation(text);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#0f0a2e', '#1f1550', '#0f0a2e']}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons name="close" size={24} color="rgba(255,255,255,0.6)" />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.sparkle}>✨</Text>
          <Text style={styles.title}>AI Настрой дня</Text>
          <Text style={styles.subtitle}>
            Выберите своё настроение, и ИИ создаст для вас персональную аффирмацию
          </Text>
        </View>

        <View style={styles.moodSection}>
          <Text style={styles.moodLabel}>Как вы себя чувствуете?</Text>
          <View style={styles.moodRow}>
            {moodOptions.map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[
                  styles.moodCard,
                  selectedMood === option.key && styles.moodCardSelected,
                ]}
                onPress={() => handleMoodSelect(option.key)}
                activeOpacity={0.7}
              >
                <Text style={styles.moodEmoji}>{option.emoji}</Text>
                <Text
                  style={[
                    styles.moodText,
                    selectedMood === option.key && styles.moodTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#7C5CFF" />
            <Text style={styles.loadingText}>ИИ создаёт вашу аффирмацию...</Text>
          </View>
        )}

        {affirmation && !loading && (
          <View style={styles.resultSection}>
            <LinearGradient
              colors={['rgba(124, 92, 255, 0.15)', 'rgba(108, 99, 255, 0.05)']}
              style={styles.resultCard}
            >
              <Text style={styles.resultQuote}>🪷</Text>
              <Text style={styles.resultText}>{affirmation}</Text>
              <TouchableOpacity
                style={styles.regenerateButton}
                onPress={() => selectedMood && handleMoodSelect(selectedMood)}
                activeOpacity={0.7}
              >
                <Ionicons name="refresh" size={18} color="#7C5CFF" />
                <Text style={styles.regenerateText}>Сгенерировать ещё</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 24,
    flexGrow: 1,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 4,
    marginBottom: 8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 36,
  },
  sparkle: {
    fontSize: 56,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  moodSection: {
    marginBottom: 32,
  },
  moodLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 14,
  },
  moodCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  moodCardSelected: {
    borderColor: '#7C5CFF',
    backgroundColor: 'rgba(124, 92, 255, 0.12)',
  },
  moodEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  moodText: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.6)',
  },
  moodTextSelected: {
    color: '#fff',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 16,
  },
  loadingText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
  },
  resultSection: {
    marginBottom: 16,
  },
  resultCard: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(124, 92, 255, 0.2)',
  },
  resultQuote: {
    fontSize: 36,
    textAlign: 'center',
    marginBottom: 16,
  },
  resultText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 26,
    textAlign: 'center',
    fontWeight: '400',
    marginBottom: 20,
  },
  regenerateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(124, 92, 255, 0.12)',
  },
  regenerateText: {
    fontSize: 14,
    color: '#7C5CFF',
    fontWeight: '600',
  },
});
