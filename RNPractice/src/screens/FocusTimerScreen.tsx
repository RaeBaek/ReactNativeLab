import { useEffect, useState } from 'react';
import {
  AppState,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { AppColors } from '../theme';

const SECOND_MS = 1000;
const FOCUS_DURATION_MS = 25 * 60 * SECOND_MS;

type TimerState = {
  remainingMs: number;
  deadline: number | null;
};

const INITIAL_TIMER: TimerState = {
  remainingMs: FOCUS_DURATION_MS,
  deadline: null,
};

export default function FocusTimerScreen({
  colors,
  isVisible,
}: {
  colors: AppColors;
  isVisible: boolean;
}) {
  const [timer, setTimer] = useState(INITIAL_TIMER);
  const { deadline, remainingMs } = timer;

  useEffect(() => {
    if (!isVisible || deadline === null) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout> | undefined;

    function refreshTime(endsAt: number) {
      const timeLeft = Math.max(endsAt - Date.now(), 0);

      setTimer(current =>
        current.deadline === endsAt
          ? { remainingMs: timeLeft, deadline: timeLeft > 0 ? endsAt : null }
          : current,
      );

      if (timeLeft > 0) {
        // Refresh when the displayed number of seconds changes.
        timeout = setTimeout(
          () => refreshTime(endsAt),
          timeLeft % SECOND_MS || SECOND_MS,
        );
      }
    }

    const subscription = AppState.addEventListener('change', state => {
      clearTimeout(timeout);
      if (state === 'active') {
        refreshTime(deadline);
      }
    });

    if (AppState.currentState === 'active' || AppState.currentState === null) {
      refreshTime(deadline);
    }

    return () => {
      clearTimeout(timeout);
      subscription.remove();
    };
  }, [deadline, isVisible]);

  function toggleTimer() {
    const now = Date.now();

    setTimer(current => {
      if (current.deadline !== null) {
        return {
          remainingMs: Math.max(current.deadline - now, 0),
          deadline: null,
        };
      }

      const duration = current.remainingMs || FOCUS_DURATION_MS;
      return { remainingMs: duration, deadline: now + duration };
    });
  }

  const totalSeconds = Math.ceil(remainingMs / SECOND_MS);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const time = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
    2,
    '0',
  )}`;
  const isPaused =
    deadline === null && remainingMs > 0 && remainingMs < FOCUS_DURATION_MS;
  const primaryLabel =
    deadline !== null ? '일시정지' : isPaused ? '이어 하기' : '시작';

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <Text
          accessibilityRole="timer"
          accessibilityLabel={`남은 시간 ${minutes}분 ${seconds}초`}
          style={[styles.time, { color: colors.text }]}
        >
          {time}
        </Text>
        {remainingMs === 0 && (
          <Text
            accessibilityLiveRegion="polite"
            style={[styles.completed, { color: colors.accent }]}
          >
            집중 시간 완료!
          </Text>
        )}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={toggleTimer}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.accent },
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonLabel, { color: colors.onAccent }]}>
          {primaryLabel}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => setTimer(INITIAL_TIMER)}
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
    alignItems: 'center',
    gap: 12,
    padding: 24,
    borderRadius: 24,
  },
  time: {
    fontSize: 56,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    textAlign: 'center',
  },
  completed: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  button: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 16,
  },
  buttonLabel: {
    fontSize: 17,
    fontWeight: '600',
  },
  pressed: { opacity: 0.75 },
});
