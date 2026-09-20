const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
};

const AMBIGUOUS_CHARS = '0Oo1lI';

/**
 * Returns a cryptographically secure random integer between min (inclusive) and max (exclusive).
 * Uses window.crypto.getRandomValues and avoids modulo bias.
 */
function getSecureRandomInt(min, max) {
  const range = max - min;
  if (range <= 0) return min;

  const maxValid = Math.floor(4294967296 / range) * range;
  const randomArray = new Uint32Array(1);

  let randomValue;
  do {
    // Determine crypto environment (browser vs node test environment)
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(randomArray);
    } else {
      // Fallback for Node.js (Vitest) environment
      const crypto = require('crypto');
      randomArray[0] = crypto.randomBytes(4).readUInt32LE(0);
    }
    randomValue = randomArray[0];
  } while (randomValue >= maxValid); // Re-roll to avoid modulo bias

  return min + (randomValue % range);
}

/**
 * Shuffles an array securely in place using Fisher-Yates and crypto random.
 */
function secureShuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(0, i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * Generates a random password based on the provided options.
 */
export function generatePassword(options) {
  const {
    length = 16,
    uppercase = true,
    lowercase = true,
    numbers = true,
    symbols = true,
    excludeAmbiguous = false,
    avoidDuplicates = false
  } = options;

  let availableCharSets = [];
  if (uppercase) availableCharSets.push(CHAR_SETS.uppercase);
  if (lowercase) availableCharSets.push(CHAR_SETS.lowercase);
  if (numbers) availableCharSets.push(CHAR_SETS.numbers);
  if (symbols) availableCharSets.push(CHAR_SETS.symbols);

  if (availableCharSets.length === 0) {
    throw new Error('At least one character type must be selected.');
  }

  // Filter out ambiguous characters if requested
  if (excludeAmbiguous) {
    availableCharSets = availableCharSets.map(charSet => {
      return charSet.split('').filter(c => !AMBIGUOUS_CHARS.includes(c)).join('');
    });
  }

  // To ensure every selected group is represented
  let passwordChars = [];
  
  // Track used characters if avoidDuplicates is true
  const usedChars = new Set();
  
  const getCharFromSet = (charSet) => {
    let attempts = 0;
    while (attempts < 1000) {
      const idx = getSecureRandomInt(0, charSet.length);
      const char = charSet[idx];
      if (!avoidDuplicates || !usedChars.has(char)) {
        if (avoidDuplicates) usedChars.add(char);
        return char;
      }
      attempts++;
    }
    // If we fail to find an unused character after many attempts, fallback to using it anyway
    // (This prevents an infinite loop if length > unique characters available)
    const fallbackChar = charSet[getSecureRandomInt(0, charSet.length)];
    if (avoidDuplicates) usedChars.add(fallbackChar);
    return fallbackChar;
  };

  // Add at least one character from each selected category
  availableCharSets.forEach(charSet => {
    if (charSet.length > 0 && passwordChars.length < length) {
      passwordChars.push(getCharFromSet(charSet));
    }
  });

  // Combine all available characters into one pool for the rest of the password
  const combinedChars = availableCharSets.join('');
  if (combinedChars.length === 0) {
    throw new Error('No valid characters available with current constraints.');
  }

  // Fill the rest of the password length
  while (passwordChars.length < length) {
    passwordChars.push(getCharFromSet(combinedChars));
  }

  // Shuffle the resulting password array securely to ensure the first few characters aren't predictable
  passwordChars = secureShuffle(passwordChars);

  return passwordChars.join('');
}
