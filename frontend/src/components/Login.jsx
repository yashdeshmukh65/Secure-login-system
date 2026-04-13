import { useState } from 'react';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [statusType, setStatusType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      setMessage(data.message);
      
      if (data.success) {
        setStatusType('success');
      } else if (data.message.includes('[LOCKED]')) {
        setStatusType('error');
      } else {
        setStatusType('warning');
      }
    } catch (error) {
      setMessage("Error connecting to server. Make sure Python app is running on port 5000.");
      setStatusType('error');
    }
    setIsLoading(false);
  };

  return (
    <div className="glass-panel">
      <h2>Secure Authentication</h2>
      <p className="subtitle" style={{marginBottom: '2rem'}}>Enter your credentials below.</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input 
            type="text" 
            className="form-control" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            className="form-control" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? 'Authenticating...' : 'Login'}
        </button>
      </form>

      {message && (
        <div className={`alert alert-${statusType}`}>
          {statusType === 'success' && '✅ '}
          {statusType === 'warning' && '⚠️ '}
          {statusType === 'error' && '🚨 '}
          {message}
        </div>
      )}
    </div>
  );
}

export default Login;
