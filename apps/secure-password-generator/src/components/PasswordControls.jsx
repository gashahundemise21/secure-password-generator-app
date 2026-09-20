import React from 'react';

export default function PasswordControls({ options, setOptions, onGenerate }) {
  const handleOptionChange = (key) => (e) => {
    // Prevent disabling the last character category
    const isCharCat = ['uppercase', 'lowercase', 'numbers', 'symbols'].includes(key);
    
    if (isCharCat && options[key] === true) {
      const activeCats = ['uppercase', 'lowercase', 'numbers', 'symbols'].filter(k => options[k]).length;
      if (activeCats === 1) {
        // Can't disable the last one
        return;
      }
    }
    
    setOptions({ ...options, [key]: e.target.checked });
  };

  return (
    <div className="controls-container">
      <div className="length-control">
        <div className="length-header">
          <label htmlFor="length-slider">Password Length</label>
          <span className="length-value" aria-live="polite">{options.length}</span>
        </div>
        <input 
          id="length-slider"
          type="range"
          min="4"
          max="64"
          value={options.length}
          onChange={(e) => setOptions({ ...options, length: parseInt(e.target.value, 10) })}
          className="slider"
          aria-valuemin="4"
          aria-valuemax="64"
          aria-valuenow={options.length}
        />
      </div>

      <div className="options-grid">
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={options.uppercase} 
              onChange={handleOptionChange('uppercase')} 
              aria-label="Include Uppercase Letters"
            />
            <span className="custom-checkbox"></span>
            Include Uppercase
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={options.lowercase} 
              onChange={handleOptionChange('lowercase')} 
              aria-label="Include Lowercase Letters"
            />
            <span className="custom-checkbox"></span>
            Include Lowercase
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={options.numbers} 
              onChange={handleOptionChange('numbers')} 
              aria-label="Include Numbers"
            />
            <span className="custom-checkbox"></span>
            Include Numbers
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={options.symbols} 
              onChange={handleOptionChange('symbols')} 
              aria-label="Include Symbols"
            />
            <span className="custom-checkbox"></span>
            Include Symbols
          </label>
        </div>

        <div className="checkbox-group advanced-options">
          <label className="checkbox-label" title="Exclude ambiguous characters like 0, O, o, 1, l, I">
            <input 
              type="checkbox" 
              checked={options.excludeAmbiguous} 
              onChange={handleOptionChange('excludeAmbiguous')} 
            />
            <span className="custom-checkbox"></span>
            Exclude Ambiguous
          </label>
          <label className="checkbox-label" title="Avoid repeating the same character in the password">
            <input 
              type="checkbox" 
              checked={options.avoidDuplicates} 
              onChange={handleOptionChange('avoidDuplicates')} 
            />
            <span className="custom-checkbox"></span>
            Avoid Duplicates
          </label>
        </div>
      </div>

      <button className="generate-btn" onClick={onGenerate}>
        Generate Password
      </button>
    </div>
  );
}
