import React from 'react';
import './App.css';
import DataFetcher from './components/DataFetcher';
import TimerWithCleanup from './components/TimerWithCleanup';
import UserDashboard from './components/UserDashboard';
import TodoApp from './components/TodoApp';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React useEffect Examples</h1>
      </header>
      
      <main className="main-content">
        <section className="example-section">
          <h2>1. Data Fetching</h2>
          <DataFetcher />
        </section>

        <section className="example-section">
          <h2>2. Timer with Cleanup</h2>
          <TimerWithCleanup />
        </section>

        <section className="example-section">
          <h2>3. User Dashboard</h2>
          <UserDashboard />
        </section>

        <section className="example-section">
          <h2>4. Todo App with LocalStorage</h2>
          <TodoApp />
        </section>
      </main>
    </div>
  );
}

export default App;