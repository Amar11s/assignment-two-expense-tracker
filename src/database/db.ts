import { openDatabaseSync } from "expo-sqlite";
import { Expense, ExpenseByCategory } from "./types";

const db = openDatabaseSync("expenses.db");

export const initDB = () => {
  db.execAsync(
    `CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      amount REAL NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );`
  );
};

export const addExpense = async (expense: Expense, callback?: () => void) => {
  await db.runAsync(
    "INSERT INTO expenses (category, amount) VALUES (?, ?);",
    [expense.category, expense.amount]
  );
  callback && callback();
};

export const getExpenses = async (callback: (rows: Expense[]) => void) => {
  const result = await db.getAllAsync<Expense>(
    "SELECT * FROM expenses ORDER BY created_at DESC;"
  );
  callback(result);
};

export const getExpensesByCategory = async (
  callback: (rows: ExpenseByCategory[]) => void
) => {
  const result = await db.getAllAsync<ExpenseByCategory>(
    "SELECT category, SUM(amount) as total FROM expenses GROUP BY category;"
  );
  callback(result);
};

export const deleteExpense = async (id: number) => {
  await db.runAsync("DELETE FROM expenses WHERE id = ?;", [id]);
};