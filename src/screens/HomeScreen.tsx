import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, Button, StyleSheet } from "react-native";
import { initDB, getExpenses,getExpensesByCategory,deleteExpense } from "../database/db";
import { Expense, ExpenseByCategory } from "../database/types";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseChart from "../components/ExpenseChart";

const HomeScreen = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [chartData, setChartData] = useState<ExpenseByCategory[]>([]);

  useEffect(() => {
    initDB();
    loadData();
  }, []);

  const loadData = () => {
    getExpenses(setExpenses);
    getExpensesByCategory(setChartData);
  };
const handleDelete = async (id: number) => {
  try {
    await deleteExpense(id);
    loadData(); 
  } catch (e) {
    console.error("Delete failed", e);
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Expense Tracker</Text>

      {/* Form to add new expense */}
      <ExpenseForm onAdded={loadData} />
      {/* Pie chat to show category */}
      <ExpenseChart data={chartData} />
      {/* List of all expenses */}
      <ExpenseList onDelete={handleDelete} data={expenses} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
});

export default HomeScreen;
