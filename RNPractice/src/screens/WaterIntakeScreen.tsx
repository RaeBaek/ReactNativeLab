import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { AppColors } from '../theme';

const DAILY_GOAL = 8;

export default function WaterIntakeScreen({ colors }: { colors: AppColors }) {
  const [count, setCount] = useState(0);
  const progress = Math.min(count / DAILY_GOAL, 1);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <Text
          accessibilityRole="header"
          style={[styles.title, { color: colors.text }]}
        >
          오늘 마신 물
        </Text>
        <Text
          accessibilityLabel={`오늘 마신 물 ${count}잔, 목표 ${DAILY_GOAL}잔`}
          accessibilityLiveRegion="polite"
          style={[styles.count, { color: colors.text }]}
        >
          {count} / {DAILY_GOAL}잔
        </Text>
        <View style={[styles.track, { backgroundColor: colors.track }]}>
          <View
            style={[
              styles.fill,
              {
                backgroundColor: colors.accent,
                width: `${progress * 100}%`,
              },
            ]}
          />
        </View>
        {count >= DAILY_GOAL && (
          <Text style={[styles.goal, { color: colors.accent }]}>
            오늘 목표 달성!
          </Text>
        )}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => setCount(current => current + 1)}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.accent },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonLabel, { color: colors.onAccent }]}>
          한 잔 추가
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => setCount(0)}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={[styles.buttonLabel, { color: colors.muted }]}>
          초기화
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    padding: 24,
    gap: 12,
  },
  card: {
    gap: 16,
    borderRadius: 24,
    padding: 24,
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  count: {
    fontSize: 44,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
  goal: {
    fontSize: 16,
    fontWeight: '600',
  },
  button: {
    minHeight: 52,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  buttonLabel: {
    fontSize: 17,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
});
