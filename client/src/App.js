import React, { useState, useEffect } from 'react';
import './App.css';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import { expenseAPI } from './services/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const data = await expenseAPI.getAllExpenses();
      setExpenses(data);
      setError(null);
    } catch (err) {
      setError('Failed to load expenses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (expenseData) => {
    try {
      const newExpense = await expenseAPI.createExpense({
        ...expenseData,
        amount: parseFloat(expenseData.amount)
      });
      setExpenses([newExpense, ...expenses]);
      setError(null);
    } catch (err) {
      setError('Failed to add expense. Please try again.');
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await expenseAPI.deleteExpense(id);
      setExpenses(expenses.filter(expense => expense.id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete expense. Please try again.');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Expense Tracker</h1>
        <p>Track your daily expenses and manage your budget</p>
      </header>
      <main className="container">
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={loadExpenses}>Try Again</button>
          </div>
        )}
        <ExpenseForm onAddExpense={handleAddExpense} />
        {!loading && expenses.length > 0 && (
          <div className="expenses-summary">
            <h3>Total Expenses: ${expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}</h3>
            <p>{expenses.length} expense{expenses.length !== 1 ? 's' : ''} recorded</p>
          </div>
        )}
        {loading ? (
          <div className="loading">Loading expenses...</div>
        ) : (
          <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
        )}
      </main>
    </div>
  );
}

export default App;