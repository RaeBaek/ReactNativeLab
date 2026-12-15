import { useCallback, useEffect, useState } from 'react';
import {
  BackHandler,
  Keyboard,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import FocusTimerScreen from './src/screens/FocusTimerScreen';
import TodoListScreen from './src/screens/TodoListScreen';
import WaterIntakeScreen from './src/screens/WaterIntakeScreen';
import { darkColors, lightColors } from './src/theme';

const miniApps = [
  {
    id: 'water',
    title: '물 마시기 카운터',
    description: '오늘 마신 물과 8잔 목표를 확인해요.',
  },
  {
    id: 'todo',
    title: '할 일 목록',
    description: '할 일을 추가하고 끝낸 항목을 표시해요.',
  },
  {
    id: 'focus',
    title: '집중 타이머',
    description: '분과 초를 정해 집중 시간을 재요.',
  },
] as const;

type MiniApp = (typeof miniApps)[number];

function App() {
  const [activeApp, setActiveApp] = useState<MiniApp | null>(null);
  const isDarkMode = useColorScheme() === 'dark';
  const colors = isDarkMode ? darkColors : lightColors;

  const goHome = useCallback(() => {
    Keyboard.dismiss();
    setActiveApp(null);
  }, []);

  useEffect(() => {
    if (activeApp === null) {
      return;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        goHome();
        return true;
      },
    );

    return () => subscription.remove();
  }, [activeApp, goHome]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView
        style={[styles.screen, { backgroundColor: colors.background }]}
      >
        {activeApp === null ? (
          <ScrollView contentContainerStyle={styles.home}>
            <Text
              accessibilityRole="header"
              style={[styles.title, { color: colors.text }]}
            >
              실습 앱
            </Text>
            {miniApps.map(miniApp => (
              <Pressable
                key={miniApp.id}
                accessibilityRole="button"
                onPress={() => setActiveApp(miniApp)}
                style={({ pressed }) => [
                  styles.appCard,
                  { backgroundColor: colors.surface },
                  pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.appName, { color: colors.text }]}>
                  {miniApp.title}
                </Text>
                <Text style={[styles.description, { color: colors.muted }]}>
                  {miniApp.description}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              onPress={goHome}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.backLabel, { color: colors.accent }]}>
                홈으로
              </Text>
            </Pressable>
            <Text
              accessibilityRole="header"
              style={[styles.title, { color: colors.text }]}
            >
              {activeApp.title}
            </Text>
          </View>
        )}
        {/* Keep each screen mounted so its state survives a trip back to the home list. */}
        <View style={activeApp?.id === 'water' ? styles.screen : styles.hidden}>
          <WaterIntakeScreen colors={colors} />
        </View>
        <View style={activeApp?.id === 'todo' ? styles.screen : styles.hidden}>
          <TodoListScreen colors={colors} />
        </View>
        <View style={activeApp?.id === 'focus' ? styles.screen : styles.hidden}>
          <FocusTimerScreen
            colors={colors}
            isVisible={activeApp?.id === 'focus'}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  hidden: { display: 'none' },
  home: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    padding: 24,
    gap: 16,
  },
  header: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    gap: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  appCard: {
    gap: 6,
    borderRadius: 20,
    padding: 20,
  },
  appName: {
    fontSize: 20,
    fontWeight: '600',
  },
  description: {
    fontSize: 15,
  },
  backButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingVertical: 8,
    paddingRight: 12,
  },
  backLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: { opacity: 0.75 },
});

export default App;
