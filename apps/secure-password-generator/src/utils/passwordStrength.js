export function calculateStrength(password) {
  if (!password) {
    return { score: 0, label: 'None' };
  }

  let score = 0;
  const length = password.length;

  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (length >= 16) score += 1;

  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  // Max score could be 7 here, scale it down to 1-5
  let finalScore = 1;
  if (score >= 3) finalScore = 2; // Fair
  if (score >= 4 && length >= 8) finalScore = 3; // Good
  if (score >= 5 && length >= 12) finalScore = 4; // Strong
  if (score >= 6 && length >= 16) finalScore = 5; // Very Strong

  const labels = {
    1: 'Weak',
    2: 'Fair',
    3: 'Good',
    4: 'Strong',
    5: 'Very Strong'
  };

  return {
    score: finalScore,
    label: labels[finalScore]
  };
}
