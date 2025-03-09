import React, { useState } from 'react';
import './App.css';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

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

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Expense Tracker</h1>
        <p>Track your daily expenses and manage your budget</p>
      </header>
      <main className="container">
        <ExpenseForm onAddExpense={handleAddExpense} />
        {expenses.length > 0 && (
          <div className="expenses-summary">
            <h3>Total Expenses: ${expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}</h3>
            <p>{expenses.length} expense{expenses.length !== 1 ? 's' : ''} recorded</p>
          </div>
        )}
        <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
      </main>
    </div>
  );
}

export default App;