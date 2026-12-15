import { useEffect, useState } from 'react';
import {
  AppState,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { AppColors } from '../theme';
import FocusTimerRing from './FocusTimerRing';

const SECOND_MS = 1000;

type TimerState = {
  durationMs: number;
  remainingMs: number;
  deadline: number | null;
};

const INITIAL_TIMER: TimerState = {
  durationMs: 0,
  remainingMs: 0,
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
  const [minutesInput, setMinutesInput] = useState('00');
  const [secondsInput, setSecondsInput] = useState('00');
  const { deadline, durationMs, remainingMs } = timer;

  const enteredSeconds = Number(secondsInput);
  const enteredDuration =
    (Number(minutesInput) * 60 + enteredSeconds) * SECOND_MS;
  const inputError =
    enteredSeconds > 59 ? '초는 0~59 사이로 입력해 주세요.' : null;
  const isRunning = deadline !== null;
  const canStart = durationMs > 0;
  const canApply =
    !isRunning && inputError === null && enteredDuration !== durationMs;
  const remainingFraction = canStart
    ? Math.min(remainingMs / durationMs, 1)
    : 0;

  useEffect(() => {
    if (!isVisible || deadline === null) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout> | undefined;

    function refreshTime(endsAt: number) {
      const timeLeft = Math.max(endsAt - Date.now(), 0);

      setTimer(current =>
        current.deadline === endsAt
          ? {
              ...current,
              remainingMs: timeLeft,
              deadline: timeLeft > 0 ? endsAt : null,
            }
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

  function applyDuration() {
    if (!canApply) {
      return;
    }

    Keyboard.dismiss();
    setTimer({
      durationMs: enteredDuration,
      remainingMs: enteredDuration,
      deadline: null,
    });
  }

  function resetTimer() {
    setTimer(current => ({
      ...current,
      remainingMs: current.durationMs,
      deadline: null,
    }));
  }

  function toggleTimer() {
    if (!canStart) {
      return;
    }

    Keyboard.dismiss();
    const now = Date.now();

    setTimer(current => {
      if (current.deadline !== null) {
        return {
          ...current,
          remainingMs: Math.max(current.deadline - now, 0),
          deadline: null,
        };
      }

      const duration = current.remainingMs || current.durationMs;
      return { ...current, remainingMs: duration, deadline: now + duration };
    });
  }

  const totalSeconds = Math.ceil(remainingMs / SECOND_MS);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const time = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
    2,
    '0',
  )}`;
  const isPaused = !isRunning && remainingMs > 0 && remainingMs < durationMs;
  const primaryLabel = isRunning ? '일시정지' : isPaused ? '이어 하기' : '시작';

  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <FocusTimerRing
          colors={colors}
          remainingFraction={remainingFraction}
          time={time}
          accessibilityLabel={`남은 시간 ${minutes}분 ${seconds}초`}
        />
        {canStart && remainingMs === 0 && (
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
        accessibilityState={{ disabled: !canStart }}
        disabled={!canStart}
        onPress={toggleTimer}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: canStart ? colors.accent : colors.track },
          pressed && styles.pressed,
        ]}
      >
        <Text
          style={[
            styles.buttonLabel,
            { color: canStart ? colors.onAccent : colors.muted },
          ]}
        >
          {primaryLabel}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !canStart }}
        disabled={!canStart}
        onPress={resetTimer}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={[styles.buttonLabel, { color: colors.muted }]}>
          초기화
        </Text>
      </Pressable>

      <View style={[styles.settings, { backgroundColor: colors.surface }]}>
        <Text
          accessibilityRole="header"
          style={[styles.settingsTitle, { color: colors.text }]}
        >
          타이머 설정
        </Text>
        <View style={styles.fields}>
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: colors.muted }]}>분</Text>
            <TextInput
              accessibilityLabel="집중 시간, 분"
              editable={!isRunning}
              keyboardType="number-pad"
              maxLength={2}
              onChangeText={value =>
                setMinutesInput(value.replace(/[^0-9]/g, ''))
              }
              style={[
                styles.input,
                { color: colors.text, backgroundColor: colors.track },
              ]}
              value={minutesInput}
            />
          </View>
          <View style={styles.field}>
            <Text style={[styles.fieldLabel, { color: colors.muted }]}>초</Text>
            <TextInput
              accessibilityLabel="집중 시간, 초"
              editable={!isRunning}
              keyboardType="number-pad"
              maxLength={2}
              onChangeText={value =>
                setSecondsInput(value.replace(/[^0-9]/g, ''))
              }
              style={[
                styles.input,
                { color: colors.text, backgroundColor: colors.track },
              ]}
              value={secondsInput}
            />
          </View>
        </View>
        {inputError !== null && (
          <Text
            accessibilityLiveRegion="polite"
            style={[styles.fieldLabel, { color: colors.muted }]}
          >
            {inputError}
          </Text>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !canApply }}
          disabled={!canApply}
          onPress={applyDuration}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: canApply ? colors.accent : colors.track },
            pressed && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.buttonLabel,
              { color: canApply ? colors.onAccent : colors.muted },
            ]}
          >
            설정 적용
          </Text>
        </Pressable>
      </View>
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
  settings: {
    gap: 12,
    padding: 20,
    borderRadius: 20,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  fields: {
    flexDirection: 'row',
    gap: 12,
  },
  field: {
    flex: 1,
    gap: 6,
  },
  fieldLabel: {
    fontSize: 15,
  },
  input: {
    minHeight: 48,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 18,
    fontVariant: ['tabular-nums'],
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
