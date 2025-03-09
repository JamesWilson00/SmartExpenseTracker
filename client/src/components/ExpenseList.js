import React from 'react';
import './ExpenseList.css';

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      food: '🍽️',
      transport: '🚗',
      entertainment: '🎬',
      shopping: '🛍️',
      bills: '💳',
      health: '🏥',
      education: '📚',
      other: '📦'
    };
    return icons[category] || '📦';
  };

  if (expenses.length === 0) {
    return (
      <div className="expense-list-container">
        <h3>Recent Expenses</h3>
        <div className="empty-list">
          <p>No expenses recorded yet.</p>
        </div>
      </div>
    );
  }

  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="expense-list-container">
      <h3>Recent Expenses</h3>
      <div className="expense-list">
        {sortedExpenses.map((expense) => (
          <div key={expense.id} className="expense-item">
            <div className="expense-icon">
              {getCategoryIcon(expense.category)}
            </div>
            <div className="expense-details">
              <div className="expense-info">
                <span className="expense-category">
                  {expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}
                </span>
                <span className="expense-date">{formatDate(expense.date)}</span>
              </div>
              {expense.description && (
                <div className="expense-description">{expense.description}</div>
              )}
            </div>
            <div className="expense-amount">
              ${expense.amount.toFixed(2)}
            </div>
            {onDeleteExpense && (
              <button 
                className="delete-btn"
                onClick={() => onDeleteExpense(expense.id)}
                title="Delete expense"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;