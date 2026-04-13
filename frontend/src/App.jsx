import { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import Simulator from './components/Simulator';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('register');

  return (
    <div className="app-container">
      <header>
        <h1>Secure Authentication System</h1>
        <p className="subtitle">Advanced Cyber Defense & Attack Simulation Dashboard</p>
      </header>

      <nav>
        <button 
          className={activeTab === 'register' ? 'active' : ''} 
          onClick={() => setActiveTab('register')}
        >
          📝 Register
        </button>
        <button 
          className={activeTab === 'login' ? 'active' : ''} 
          onClick={() => setActiveTab('login')}
        >
          🔐 Secure Login
        </button>
        <button 
          className={activeTab === 'simulator' ? 'active' : ''} 
          onClick={() => setActiveTab('simulator')}
        >
          ⚔️ Brute Force
        </button>
      </nav>

      <main>
        {activeTab === 'register' && <Register />}
        {activeTab === 'login' && <Login />}
        {activeTab === 'simulator' && <Simulator />}
      </main>
    </div>
  );
}

export default App;
