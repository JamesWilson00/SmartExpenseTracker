import React, { useState } from 'react';
import './App.css';
import ExpenseForm from './components/ExpenseForm';

function App() {
  const [expenses, setExpenses] = useState([]);

  const handleAddExpense = (expenseData) => {
    const newExpense = {
      ...expenseData,
      id: Date.now(),
      amount: parseFloat(expenseData.amount)
    };
    setExpenses([...expenses, newExpense]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Expense Tracker</h1>
        <p>Track your daily expenses and manage your budget</p>
      </header>
      <main className="container">
        <ExpenseForm onAddExpense={handleAddExpense} />
        {expenses.length === 0 ? (
          <div className="welcome-message">
            <h2>No expenses yet</h2>
            <p>Add your first expense using the form above!</p>
          </div>
        ) : (
          <div className="expenses-summary">
            <h3>Total Expenses: ${expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}</h3>
            <p>{expenses.length} expense{expenses.length !== 1 ? 's' : ''} recorded</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;