import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const DAILY_GOAL = 8;

const lightColors = {
  background: '#F0F7FB',
  surface: '#FFFFFF',
  text: '#102A3A',
  muted: '#496576',
  accent: '#08688C',
  track: '#D8EAF2',
};

const darkColors = {
  background: '#101F29',
  surface: '#182D39',
  text: '#F1F8FC',
  muted: '#ABC2CF',
  accent: '#83D8F5',
  track: '#314C5C',
};

function App() {
  const [count, setCount] = useState(0);
  const isDarkMode = useColorScheme() === 'dark';
  const colors = isDarkMode ? darkColors : lightColors;
  const progress = Math.min(count / DAILY_GOAL, 1);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView
        style={[styles.screen, { backgroundColor: colors.background }]}
      >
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
            <Text
              style={[
                styles.buttonLabel,
                {
                  color: isDarkMode
                    ? darkColors.background
                    : lightColors.surface,
                },
              ]}
            >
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
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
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

export default App;
