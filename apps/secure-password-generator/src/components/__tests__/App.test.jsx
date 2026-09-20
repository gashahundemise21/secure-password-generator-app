import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import App from '../../App';

describe('Password Generator App Integration', () => {
  let originalClipboard;
  let writeTextMock;

  beforeEach(() => {
    // Mock clipboard API safely
    originalClipboard = global.navigator.clipboard;
    writeTextMock = vi.fn().mockImplementation(() => Promise.resolve());
    Object.defineProperty(global.navigator, 'clipboard', {
      value: {
        writeText: writeTextMock,
      },
      configurable: true
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalClipboard) {
      Object.defineProperty(global.navigator, 'clipboard', {
        value: originalClipboard,
        configurable: true
      });
    } else {
      delete global.navigator.clipboard;
    }
  });

  it('renders correctly and generates an initial password', () => {
    render(<App />);
    expect(screen.getByText('Secure Password Generator')).toBeInTheDocument();
    
    // Verify default state
    const lengthVal = screen.getByText('16');
    expect(lengthVal).toBeInTheDocument();
    
    const pwDisplay = document.querySelector('.password-text');
    expect(pwDisplay).toBeInTheDocument();
    expect(pwDisplay.textContent.length).toBe(16);
  });

  it('updates length when slider changes', () => {
    render(<App />);
    const slider = screen.getByRole('slider');
    
    // Change slider to 20
    fireEvent.change(slider, { target: { value: '20' } });
    
    const lengthVal = screen.getByText('20');
    expect(lengthVal).toBeInTheDocument();
    
    const generateBtn = screen.getByText(/Generate Password/i);
    fireEvent.click(generateBtn);
    
    const pwDisplay = document.querySelector('.password-text');
    expect(pwDisplay.textContent.length).toBe(20);
  });

  it('copies to clipboard on copy click', async () => {
    render(<App />);
    
    // The main copy button
    const copyBtn = screen.getByTitle('Copy to clipboard');
    fireEvent.click(copyBtn);
    
    // Since handleCopy is async, we may need to wait for it
    const { waitFor } = await import('@testing-library/react');
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalled();
    });
    expect(screen.getByText('Copied!')).toBeInTheDocument();
  });

  it('prevents disabling all character categories', async () => {
    render(<App />);
    const user = userEvent.setup();
    
    const upper = screen.getByLabelText('Include Uppercase Letters');
    const lower = screen.getByLabelText('Include Lowercase Letters');
    const num = screen.getByLabelText('Include Numbers');
    const sym = screen.getByLabelText('Include Symbols');
    
    await user.click(upper); // disable
    await user.click(lower); // disable
    await user.click(num);   // disable
    
    // Attempt to disable the last one (symbols)
    await user.click(sym);
    
    // It should remain checked
    expect(sym).toBeChecked();
  });

  it('adds generated password to history', async () => {
    render(<App />);
    const user = userEvent.setup();
    
    const generateBtn = screen.getByText(/Generate Password/i);
    await user.click(generateBtn);
    await user.click(generateBtn);
    
    // The history list should contain previous passwords
    const historyList = document.querySelector('.history-list');
    expect(historyList).toBeInTheDocument();
    expect(historyList.children.length).toBeGreaterThan(0);
  });
  
  it('clears history when clear button is clicked', async () => {
    render(<App />);
    const user = userEvent.setup();
    
    const generateBtn = screen.getByText(/Generate Password/i);
    await user.click(generateBtn);
    await user.click(generateBtn);
    
    const clearBtn = screen.getByRole('button', { name: /Clear password history/i });
    await user.click(clearBtn);
    
    const historyList = document.querySelector('.history-list');
    expect(historyList).not.toBeInTheDocument();
  });
});
