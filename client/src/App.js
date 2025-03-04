import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Expense Tracker</h1>
        <p>Track your daily expenses and manage your budget</p>
      </header>
      <main className="container">
        <div className="welcome-message">
          <h2>Welcome to your expense tracker!</h2>
          <p>Start by adding your first expense.</p>
        </div>
      </main>
    </div>
  );
}

export default App;