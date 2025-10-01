import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState("");

  const add = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Введите задачу..."
        value={text}
        onChangeText={setText}
      />
      <Button title="Добавить" onPress={add} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", marginBottom: 10 },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    marginRight: 10,
    padding: 5
  }
});
