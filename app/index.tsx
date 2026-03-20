import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSubscription } from '@/context/SubscriptionContext';
import { meditations, type Meditation } from '@/data/meditations';
import { MeditationCard } from '@/components/MeditationCard';

const HORIZONTAL_PADDING = 24;
const CARD_GAP = 12;

export default function MeditationsScreen() {
  const { isSubscribed } = useSubscription();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const cardWidth = (width - HORIZONTAL_PADDING * 2 - CARD_GAP) / 2;

  const handleMeditationPress = useCallback(
    (meditation: Meditation) => {
      if (meditation.locked && !isSubscribed) {
        router.push('/paywall');
      } else {
        Alert.alert(
          meditation.title,
          `Запуск медитации «${meditation.title}» (${meditation.duration})`,
        );
      }
    },
    [isSubscribed, router],
  );

  const renderHeader = () => (
    <View>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Добро пожаловать в</Text>
          <Text style={styles.appName}>ZenPulse</Text>
        </View>
        {!isSubscribed ? (
          <TouchableOpacity
            style={styles.premiumBadge}
            onPress={() => router.push('/paywall')}
            activeOpacity={0.7}
          >
            <Ionicons name="diamond" size={16} color="#FFD700" />
            <Text style={styles.premiumText}>PRO</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.subscribedBadge}>
            <Ionicons name="checkmark-circle" size={16} color="#43e97b" />
            <Text style={styles.subscribedText}>Premium</Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={styles.aiCard}
        onPress={() => router.push('/mood')}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={['#6C63FF', '#3F3D99', '#2D2B70']}
          style={styles.aiCardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.aiCardContent}>
            <View style={styles.aiCardLeft}>
              <View style={styles.aiLabel}>
                <MaterialCommunityIcons name="creation" size={14} color="#FFD700" />
                <Text style={styles.aiLabelText}>AI Настрой дня</Text>
              </View>
              <Text style={styles.aiCardTitle}>
                {'Узнайте свою\nаффирмацию'}
              </Text>
              <Text style={styles.aiCardSub}>
                Выберите настроение и получите персональный текст
              </Text>
            </View>
            <Text style={styles.aiEmoji}>🧠</Text>
          </View>
          <View style={styles.aiCardButton}>
            <Text style={styles.aiCardButtonText}>Начать</Text>
            <Ionicons name="arrow-forward" size={16} color="#fff" />
          </View>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Медитации</Text>
        <Text style={styles.sectionCount}>{meditations.length} сессий</Text>
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={['#0f0a2e', '#1a1145', '#0f0a2e']}
      style={styles.container}
    >
      <FlatList
        data={meditations}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <MeditationCard
            meditation={item}
            isLocked={item.locked && !isSubscribed}
            onPress={() => handleMeditationPress(item)}
            width={cardWidth}
          />
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 4,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -0.5,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 215, 0, 0.3)',
  },
  premiumText: {
    color: '#FFD700',
    fontSize: 13,
    fontWeight: '700',
  },
  subscribedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(67, 233, 123, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(67, 233, 123, 0.3)',
  },
  subscribedText: {
    color: '#43e97b',
    fontSize: 13,
    fontWeight: '700',
  },
  aiCard: {
    marginBottom: 28,
    borderRadius: 20,
    overflow: 'hidden',
  },
  aiCardGradient: {
    padding: 20,
  },
  aiCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  aiCardLeft: {
    flex: 1,
    marginRight: 16,
  },
  aiLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  aiLabelText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  aiCardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
    lineHeight: 28,
  },
  aiCardSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 18,
  },
  aiEmoji: {
    fontSize: 48,
  },
  aiCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    marginTop: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  aiCardButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  sectionCount: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  row: {
    justifyContent: 'space-between',
  },
});
