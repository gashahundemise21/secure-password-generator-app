import React, { useState } from 'react';
import { Copy, Trash2, Check } from 'lucide-react';

export default function PasswordHistory({ history, clearHistory }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = async (password, index) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(password);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = password;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy from history', err);
      alert('Failed to copy to clipboard.');
    }
  };

  if (history.length === 0) {
    return null;
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h3>Session History</h3>
        <button onClick={clearHistory} className="clear-history-btn" aria-label="Clear password history" title="Clear history">
          <Trash2 size={16} />
          <span>Clear</span>
        </button>
      </div>
      <ul className="history-list">
        {history.map((pw, index) => (
          <li key={index} className="history-item">
            <span className="history-password">{pw}</span>
            <button 
              className="history-copy-btn" 
              onClick={() => handleCopy(pw, index)}
              aria-label={copiedIndex === index ? "Copied" : "Copy password from history"}
              title="Copy"
            >
              {copiedIndex === index ? <Check size={16} className="icon-success" /> : <Copy size={16} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
