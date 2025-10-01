// app/(tabs)/index.tsx
import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TaskInput from "../components/TaskInput";
import TaskItem from "../components/TaskItem";

export default function App() {
  const [tasks, setTasks] = useState([]);

  // Загрузка при старте
  useEffect(() => {
    loadTasks();
  }, []);

  // Сохранение при изменении
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (text: string) => {
    if (!text || !text.trim()) return;
    setTasks(prev => [...prev, { id: Date.now().toString(), text, completed: false }]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const saveTasks = async (tasksToSave: any[]) => {
    try {
      await AsyncStorage.setItem("tasks", JSON.stringify(tasksToSave));
    } catch (e) {
      console.log("Ошибка сохранения:", e);
    }
  };

  const loadTasks = async () => {
    try {
      const stored = await AsyncStorage.getItem("tasks");
      if (stored) setTasks(JSON.parse(stored));
    } catch (e) {
      console.log("Ошибка загрузки:", e);
    }
  };

  const completedCount = tasks.filter((t: any) => t.completed).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 To-Do List</Text>
      <TaskInput onAdd={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }: { item: any }) => (
          <TaskItem
            task={item}
            onToggle={() => toggleTask(item.id)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
      />

      <Text style={styles.counter}>
        Всего: {tasks.length} | Выполнено: {completedCount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  counter: { marginTop: 10, fontSize: 16, fontWeight: "500" }
});
