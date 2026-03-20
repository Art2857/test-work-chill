import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSubscription } from '@/context/SubscriptionContext';

type Plan = 'monthly' | 'annual';

const benefits: { icon: React.ComponentProps<typeof MaterialCommunityIcons>['name']; text: string }[] = [
  { icon: 'infinity', text: 'Безлимитный доступ ко всем медитациям' },
  { icon: 'moon-waning-crescent', text: 'Эксклюзивные сессии для глубокого сна' },
  { icon: 'creation', text: 'AI-генерация персональных медитаций' },
  { icon: 'bell-off-outline', text: 'Без рекламы и отвлечений' },
  { icon: 'download', text: 'Офлайн-доступ к контенту' },
];

export default function PaywallScreen() {
  const [selectedPlan, setSelectedPlan] = useState<Plan>('annual');
  const { subscribe } = useSubscription();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSubscribe = async () => {
    await subscribe();
    router.back();
  };

  const handleRestore = () => {
    Alert.alert('Восстановление', 'Активные покупки не найдены');
  };

  return (
    <LinearGradient
      colors={['#1a0a3e', '#2d1b69', '#1a0a3e']}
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

        <View style={styles.headerSection}>
          <Text style={styles.lotus}>🪷</Text>
          <Text style={styles.title}>
            {'Откройте полный\nдоступ к ZenPulse'}
          </Text>
          <Text style={styles.subtitle}>
            Начните путь к осознанности с Premium-подпиской
          </Text>
        </View>

        <View style={styles.benefitsSection}>
          {benefits.map((benefit, index) => (
            <View key={index} style={styles.benefitRow}>
              <View style={styles.benefitIconContainer}>
                <MaterialCommunityIcons
                  name={benefit.icon}
                  size={20}
                  color="#9C7CFF"
                />
              </View>
              <Text style={styles.benefitText}>{benefit.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.plansSection}>
          <TouchableOpacity
            style={[
              styles.planCard,
              selectedPlan === 'annual' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('annual')}
            activeOpacity={0.8}
          >
            <View style={styles.saveBadge}>
              <Text style={styles.saveBadgeText}>ВЫГОДНО −60%</Text>
            </View>
            <View style={styles.planRow}>
              <View
                style={[
                  styles.radioOuter,
                  selectedPlan === 'annual' && styles.radioOuterSelected,
                ]}
              >
                {selectedPlan === 'annual' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.planInfo}>
                <Text style={styles.planName}>Годовая подписка</Text>
                <Text style={styles.planPrice}>
                  <Text style={styles.priceAmount}>3 990 ₽</Text> / год
                </Text>
                <Text style={styles.priceMonthly}>≈ 332 ₽/мес</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.planCard,
              selectedPlan === 'monthly' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('monthly')}
            activeOpacity={0.8}
          >
            <View style={styles.planRow}>
              <View
                style={[
                  styles.radioOuter,
                  selectedPlan === 'monthly' && styles.radioOuterSelected,
                ]}
              >
                {selectedPlan === 'monthly' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.planInfo}>
                <Text style={styles.planName}>Месячная подписка</Text>
                <Text style={styles.planPrice}>
                  <Text style={styles.priceAmount}>799 ₽</Text> / месяц
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handleSubscribe}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#7C5CFF', '#6C63FF', '#5B4FE8']}
            style={styles.ctaGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.ctaText}>Попробовать бесплатно</Text>
            <Text style={styles.ctaSubtext}>
              {selectedPlan === 'annual'
                ? '7 дней бесплатно, затем 3 990 ₽/год'
                : '3 дня бесплатно, затем 799 ₽/мес'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.restoreButton} onPress={handleRestore}>
          <Text style={styles.restoreText}>Восстановить покупки</Text>
        </TouchableOpacity>

        <Text style={styles.legal}>
          Подписка продлевается автоматически. Отменить можно в любой момент в
          настройках App Store.
        </Text>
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
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 4,
    marginBottom: 8,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  lotus: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    lineHeight: 22,
  },
  benefitsSection: {
    marginBottom: 32,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 14,
  },
  benefitIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(156, 124, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    flex: 1,
    fontSize: 15,
    color: '#fff',
    fontWeight: '500',
  },
  plansSection: {
    gap: 12,
    marginBottom: 24,
  },
  planCard: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    padding: 18,
    backgroundColor: 'rgba(255,255,255,0.03)',
    overflow: 'hidden',
  },
  planCardSelected: {
    borderColor: '#7C5CFF',
    backgroundColor: 'rgba(124, 92, 255, 0.08)',
  },
  saveBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FFD700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderBottomLeftRadius: 10,
  },
  saveBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#1a0a3e',
    letterSpacing: 0.5,
  },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: '#7C5CFF',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#7C5CFF',
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  planPrice: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  priceAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  priceMonthly: {
    fontSize: 12,
    color: '#9C7CFF',
    marginTop: 2,
    fontWeight: '600',
  },
  ctaButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  ctaGradient: {
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  ctaText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  ctaSubtext: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  restoreButton: {
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 12,
  },
  restoreText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    textDecorationLine: 'underline',
  },
  legal: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.3)',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 16,
  },
});
