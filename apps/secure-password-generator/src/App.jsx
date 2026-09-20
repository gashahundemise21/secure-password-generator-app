import React, { useState, useEffect, useCallback } from 'react';
import PasswordDisplay from './components/PasswordDisplay';
import PasswordControls from './components/PasswordControls';
import PasswordHistory from './components/PasswordHistory';
import { generatePassword } from './utils/passwordGenerator';
import { ShieldCheck } from 'lucide-react';

export default function App() {
  const [options, setOptions] = useState({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
    avoidDuplicates: false
  });
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [history, setHistory] = useState([]);

  const handleGenerate = useCallback(() => {
    try {
      const pwd = generatePassword(options);
      setCurrentPassword(pwd);
      setHistory((prev) => {
        const newHistory = [pwd, ...prev.filter(p => p !== pwd)].slice(0, 10);
        return newHistory;
      });
    } catch (err) {
      alert(err.message);
    }
  }, [options]);

  useEffect(() => {
    handleGenerate();
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearHistory = () => {
    setHistory(currentPassword ? [currentPassword] : []);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <ShieldCheck size={36} className="header-icon" />
        <h1>Secure Password Generator</h1>
      </header>
      
      <main className="main-content">
        <PasswordDisplay password={currentPassword} />
        <PasswordControls 
          options={options} 
          setOptions={setOptions} 
          onGenerate={handleGenerate} 
        />
        <PasswordHistory 
          // Only show passwords in history that are not the currently displayed one
          history={history.filter(h => h !== currentPassword)} 
          clearHistory={clearHistory} 
        />
      </main>

      <footer className="app-footer">
        <p>Passwords are generated locally in your browser using cryptographically secure APIs.</p>
      </footer>
    </div>
  );
}
