import React, { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { calculateStrength } from '../utils/passwordStrength';

export default function PasswordDisplay({ password }) {
  const [copied, setCopied] = useState(false);
  const strength = calculateStrength(password);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = async () => {
    if (!password) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(password);
      } else {
        // Fallback for missing clipboard API
        const textArea = document.createElement('textarea');
        textArea.value = password;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy', err);
      // Even if it fails, we shouldn't crash, perhaps show an alert or just fail silently
      alert("Failed to copy to clipboard.");
    }
  };

  return (
    <div className="password-display-container">
      <div className="password-display-box">
        <span 
          className={`password-text ${!password ? 'placeholder' : ''}`}
          aria-live="polite"
        >
          {password || 'Click Generate...'}
        </span>
        <button 
          className="copy-btn" 
          onClick={handleCopy} 
          aria-label={copied ? "Copied" : "Copy password to clipboard"}
          disabled={!password}
          title="Copy to clipboard"
        >
          {copied ? <Check size={24} className="icon-success" /> : <Copy size={24} />}
          <span className={`copy-feedback ${copied ? 'visible' : ''}`} aria-live="assertive">Copied!</span>
        </button>
      </div>

      <div className="strength-meter">
        <div className="strength-label" aria-live="polite">
          Strength: <span className={`strength-text level-${strength.score}`}>{strength.label}</span>
        </div>
        <div className="strength-bars" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((val) => (
            <div 
              key={val} 
              className={`strength-bar ${val <= strength.score ? `active level-${strength.score}` : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
