import { describe, it, expect } from 'vitest';
import { calculateStrength } from '../passwordStrength';

describe('calculateStrength', () => {
  it('returns None for empty password', () => {
    expect(calculateStrength('')).toEqual({ score: 0, label: 'None' });
  });

  it('returns Weak for short, simple passwords', () => {
    expect(calculateStrength('abc')).toEqual({ score: 1, label: 'Weak' });
  });

  it('returns Fair for a medium length mixed password', () => {
    const result = calculateStrength('abcDEF1'); // len 7, 3 types (lower, upper, num) = score 3
    expect(result).toEqual({ score: 2, label: 'Fair' });
  });

  it('returns Good for a longer mixed password', () => {
    const result = calculateStrength('abcDEF12'); // len 8, 3 types = score 3+1 (len 8) = 4
    expect(result).toEqual({ score: 3, label: 'Good' });
  });

  it('returns Strong for a long, complex password', () => {
    const result = calculateStrength('aB1!cdefgHIJ'); // len 12, 4 types = score 4+2 (len 12) = 6
    expect(result).toEqual({ score: 4, label: 'Strong' });
  });

  it('returns Very Strong for very long, highly complex passwords', () => {
    const result = calculateStrength('aB1!cdefgHIJklmnOP2@'); // len 20, 4 types = score 4+3 (len 16) = 7
    expect(result).toEqual({ score: 5, label: 'Very Strong' });
  });
});
