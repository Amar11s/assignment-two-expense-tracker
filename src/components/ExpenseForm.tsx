import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { addExpense } from "../database/db";

type Props = { onAdded: () => void };

const ExpenseForm: React.FC<Props> = ({ onAdded }) => {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    if (!category || !amount) return;
    addExpense({ category, amount: parseFloat(amount) }, onAdded);
    setCategory("");
    setAmount("");
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />
      <Button title="Add" onPress={handleAdd} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: "row", marginBottom: 16, alignItems: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginRight: 8,
    flex: 1,
    borderRadius: 6,
  },
});

export default ExpenseForm;
