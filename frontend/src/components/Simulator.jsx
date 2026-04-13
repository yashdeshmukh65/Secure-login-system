import { useState, useRef, useEffect } from 'react';

function Simulator() {
  const [target, setTarget] = useState('');
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [isAttacking, setIsAttacking] = useState(false);
  const terminalRef = useRef(null);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  const handleAttack = async () => {
    if (!target) return;
    setIsAttacking(true);
    setLogs([`🚀 Initializing attack on target: ${target}`]);
    setProgress(0);

    try {
      // 1. Check if user exists
      const checkRes = await fetch('http://localhost:5000/api/check_user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: target })
      });
      const checkData = await checkRes.json();
      
      if (!checkData.exists) {
        setLogs(prev => [...prev, `<span class="text-red">❌ Error: Target '${target}' not found in database. ABORT.</span>`]);
        setIsAttacking(false);
        return;
      }

      // 2. Fetch Wordlist from server
      setLogs(prev => [...prev, `📂 Fetching dictionary wordlist...`]);
      const wordRes = await fetch('http://localhost:5000/api/wordlist');
      const wordData = await wordRes.json();

      if (!wordData.success) {
        setLogs(prev => [...prev, `<span class="text-red">❌ Error: ${wordData.message}</span>`]);
        setIsAttacking(false);
        return;
      }

      const passwords = wordData.words;
      setLogs(prev => [...prev, `✔️ Loaded ${passwords.length} passwords from dictionary.`]);
      setLogs(prev => [...prev, `🔥 Sprinting...`]);
      
      // 3. Bruteforce loop
      for (let i = 0; i < passwords.length; i++) {
        const pw = passwords[i];
        const newProgress = Math.round(((i + 1) / passwords.length) * 100);
        setProgress(newProgress);
        
        setLogs(prev => [...prev, `> [Attempt ${i+1}] Testing password: '${pw}'`]);
        
        const loginRes = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: target, password: pw })
        });
        const loginData = await loginRes.json();

        if (loginData.success) {
          setLogs(prev => [...prev, `<br/><span class="text-green">[SUCCESS] Payload Match! Password cracked: '${pw}'</span>`]);
          break;
        } else {
          setLogs(prev => [...prev, `<span class="text-yellow">[FAIL] Server says: ${loginData.message}</span>`]);
          
          if (loginData.message.includes('[LOCKED]')) {
             setLogs(prev => [...prev, `<br/><span class="text-red">[ALERT] Defender active. Account Locked!</span>`]);
             setLogs(prev => [...prev, `<span class="text-red">[ALERT] Attack Thwarted automatically. Stopping.</span>`]);
             break;
          }
        }
      }

    } catch (err) {
      setLogs(prev => [...prev, `<span class="text-red">❌ Error connecting to API server at localhost:5000</span>`]);
    }
    
    setIsAttacking(false);
  };

  return (
    <div className="glass-panel simulator-panel">
      <h2>Brute Force Simulator</h2>
      <p className="subtitle" style={{marginBottom: '2rem'}}>Visualized attack tool against the secure login endpoint.</p>
      
      <div className="form-group" style={{ display: 'flex', gap: '1rem' }}>
        <input 
          type="text" 
          className="form-control" 
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="Enter target username..."
          disabled={isAttacking}
        />
        <button 
          className="btn btn-danger" 
          style={{ width: 'auto', whiteSpace: 'nowrap' }}
          onClick={handleAttack}
          disabled={isAttacking || !target}
        >
          {isAttacking ? 'Sprinting...' : 'Launch Attack'}
        </button>
      </div>

      <div className="progress-bar-container">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="terminal" ref={terminalRef}>
        {logs.map((log, idx) => (
           <div 
             key={idx} 
             className="terminal-line text-white" 
             dangerouslySetInnerHTML={{ __html: log }} 
           />
        ))}
        {logs.length === 0 && (
           <div className="terminal-line text-muted">Awaiting target parameters...</div>
        )}
      </div>
    </div>
  );
}

export default Simulator;
