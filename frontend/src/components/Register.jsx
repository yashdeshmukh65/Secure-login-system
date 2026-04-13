import { useState } from 'react';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      setMessage(data.message);
      setIsSuccess(data.success);
      if (data.success) {
        setUsername('');
        setPassword('');
      }
    } catch (error) {
      setMessage("Error connecting to server. Is the Python API running?");
      setIsSuccess(false);
    }
  };

  return (
    <div className="glass-panel">
      <h2>User Registration</h2>
      <p className="subtitle" style={{marginBottom: '2rem'}}>Create an account to test the system.</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Choose a Username</label>
          <input 
            type="text" 
            className="form-control" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
            placeholder="e.g., admin"
          />
        </div>
        <div className="form-group">
          <label>Choose a Password</label>
          <input 
            type="password" 
            className="form-control" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
            placeholder="••••••••"
          />
        </div>
        <button type="submit" className="btn btn-primary">Register Account</button>
      </form>

      {message && (
        <div className={`alert ${isSuccess ? 'alert-success' : 'alert-error'}`}>
          {isSuccess ? '✅ ' : '🚨 '} {message}
        </div>
      )}
    </div>
  );
}

export default Register;
