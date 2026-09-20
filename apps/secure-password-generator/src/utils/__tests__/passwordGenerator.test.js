import { describe, it, expect } from 'vitest';
import { generatePassword } from '../passwordGenerator';

describe('generatePassword', () => {
  it('generates a password of the requested length', () => {
    const pwd = generatePassword({ length: 10, uppercase: true, lowercase: true });
    expect(pwd.length).toBe(10);
  });

  it('throws an error if no character types are selected', () => {
    expect(() => generatePassword({ 
      uppercase: false, 
      lowercase: false, 
      numbers: false, 
      symbols: false 
    })).toThrow('At least one character type must be selected.');
  });

  it('only includes uppercase if only uppercase is selected', () => {
    const pwd = generatePassword({ length: 20, uppercase: true, lowercase: false, numbers: false, symbols: false });
    expect(pwd).toMatch(/^[A-Z]+$/);
  });

  it('only includes lowercase if only lowercase is selected', () => {
    const pwd = generatePassword({ length: 20, uppercase: false, lowercase: true, numbers: false, symbols: false });
    expect(pwd).toMatch(/^[a-z]+$/);
  });

  it('only includes numbers if only numbers are selected', () => {
    const pwd = generatePassword({ length: 20, uppercase: false, lowercase: false, numbers: true, symbols: false });
    expect(pwd).toMatch(/^[0-9]+$/);
  });
  
  it('includes at least one character from each selected group', () => {
    const pwd = generatePassword({ length: 4, uppercase: true, lowercase: true, numbers: true, symbols: true });
    expect(pwd).toMatch(/[A-Z]/);
    expect(pwd).toMatch(/[a-z]/);
    expect(pwd).toMatch(/[0-9]/);
    expect(pwd).toMatch(/[!@#$%^&*()_+~`|}{[\]:;?><,./-=]/);
  });

  it('excludes ambiguous characters if requested', () => {
    const pwd = generatePassword({ 
      length: 100, 
      uppercase: true, 
      lowercase: true, 
      numbers: true, 
      symbols: false, 
      excludeAmbiguous: true 
    });
    expect(pwd).not.toMatch(/[0Oo1lI]/);
  });

  it('avoids duplicates if requested and possible', () => {
    const pwd = generatePassword({ 
      length: 10, 
      uppercase: false, 
      lowercase: false, 
      numbers: true, 
      symbols: false, 
      avoidDuplicates: true 
    });
    const uniqueChars = new Set(pwd.split(''));
    expect(uniqueChars.size).toBe(10);
  });
});
