import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { Meditation } from '@/data/meditations';

interface Props {
  meditation: Meditation;
  isLocked: boolean;
  onPress: () => void;
  width: number;
}

export function MeditationCard({ meditation, isLocked, onPress, width }: Props) {
  return (
    <TouchableOpacity
      style={[styles.container, { width }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={isLocked ? ['#2a2a4a', '#1e1e3a'] : meditation.colors}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {isLocked && (
          <View style={styles.lockBadge}>
            <Ionicons name="lock-closed" size={12} color="rgba(255,255,255,0.7)" />
          </View>
        )}
        <Text style={[styles.icon, isLocked && styles.locked]}>{meditation.icon}</Text>
        <Text style={[styles.title, isLocked && styles.locked]}>{meditation.title}</Text>
        <Text style={[styles.subtitle, isLocked && styles.locked]} numberOfLines={2}>
          {meditation.subtitle}
        </Text>
        <View style={styles.footer}>
          <View style={styles.durationBadge}>
            <Ionicons
              name="time-outline"
              size={11}
              color={isLocked ? 'rgba(255,255,255,0.4)' : '#fff'}
            />
            <Text style={[styles.duration, isLocked && styles.locked]}>
              {meditation.duration}
            </Text>
          </View>
          <Text style={[styles.category, isLocked && styles.locked]}>
            {meditation.category}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradient: {
    padding: 14,
    minHeight: 170,
    justifyContent: 'space-between',
  },
  lockBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 10,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 30,
    marginBottom: 8,
  },
  locked: {
    opacity: 0.4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 15,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  duration: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
  },
  category: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
  },
});
