import React from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.item}>
      <TouchableOpacity onPress={onToggle} style={{ flex: 1 }}>
        <Text style={[styles.text, task.completed && styles.completed]}>
          {task.text}
        </Text>
      </TouchableOpacity>
      <Button title="❌" onPress={onDelete} color="#ff4444" />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "#222222", // фон для задачи (тёмный)
    borderColor: "#444444"
  },
  text: {
    fontSize: 16,
    color: "#ffffff" // белый текст
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#888888" // серый для выполненных
  }
});
