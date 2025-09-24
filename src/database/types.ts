export type Expense = {
  id?: number;
  category: string;
  amount: number;
  created_at?: string;
};

export type ExpenseByCategory = {
  category: string;
  total: number;
};
