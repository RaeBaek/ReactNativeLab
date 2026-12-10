import { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { AppColors } from '../theme';

type TodoItem = {
  id: number;
  title: string;
  completed: boolean;
};

export default function TodoListScreen({ colors }: { colors: AppColors }) {
  const [draft, setDraft] = useState('');
  const [items, setItems] = useState<TodoItem[]>([]);
  const nextId = useRef(0);
  const title = draft.trim();

  function addItem() {
    if (title.length === 0) {
      return;
    }

    nextId.current += 1;
    const item = { id: nextId.current, title, completed: false };
    setItems(current => [...current, item]);
    setDraft('');
  }

  function toggleItem(id: number) {
    setItems(current =>
      current.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  function deleteItem(id: number) {
    setItems(current => current.filter(item => item.id !== id));
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}
    >
      <View style={styles.form}>
        <TextInput
          accessibilityLabel="새 할 일"
          placeholder="새 할 일"
          placeholderTextColor={colors.muted}
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={addItem}
          returnKeyType="done"
          style={[
            styles.input,
            { backgroundColor: colors.surface, color: colors.text },
          ]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: title.length === 0 }}
          disabled={title.length === 0}
          onPress={addItem}
          style={({ pressed }) => [
            styles.addButton,
            {
              backgroundColor:
                title.length === 0 ? colors.track : colors.accent,
            },
            pressed && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.actionText,
              { color: title.length === 0 ? colors.muted : colors.onAccent },
            ]}
          >
            추가
          </Text>
        </Pressable>
      </View>
      <FlatList
        data={items}
        keyboardShouldPersistTaps="handled"
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.muted }]}>
            아직 할 일이 없어요.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: colors.surface }]}>
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: item.completed }}
              accessibilityLabel={item.title}
              onPress={() => toggleItem(item.id)}
              style={({ pressed }) => [styles.task, pressed && styles.pressed]}
            >
              <View
                style={[
                  styles.checkbox,
                  { borderColor: colors.accent },
                  item.completed && { backgroundColor: colors.accent },
                ]}
              >
                {item.completed && (
                  <Text style={[styles.checkmark, { color: colors.onAccent }]}>
                    ✓
                  </Text>
                )}
              </View>
              <Text
                style={[
                  styles.taskTitle,
                  { color: item.completed ? colors.muted : colors.text },
                  item.completed && styles.completed,
                ]}
              >
                {item.title}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${item.title} 삭제`}
              onPress={() => deleteItem(item.id)}
              style={({ pressed }) => [
                styles.deleteButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.actionText, { color: colors.accent }]}>
                삭제
              </Text>
            </Pressable>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
  },
  form: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 8,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 12,
  },
  input: {
    flex: 1,
    minHeight: 52,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 17,
  },
  addButton: {
    minHeight: 52,
    justifyContent: 'center',
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 8,
  },
  empty: {
    fontSize: 16,
    paddingVertical: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
  },
  task: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 52,
    padding: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 7,
  },
  checkmark: {
    fontSize: 15,
    fontWeight: '700',
  },
  taskTitle: {
    flex: 1,
    fontSize: 17,
  },
  completed: {
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pressed: { opacity: 0.75 },
});
