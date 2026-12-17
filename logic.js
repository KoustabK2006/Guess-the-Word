/* Pure game logic functions (no DOM access) */

/**
 * Filters a word array to uppercase A-Z words of the given length.
 * Invalid entries (wrong length, spaces, hyphens, numbers) are skipped.
 */
function cleanWordList(list, length) {
  if (!Array.isArray(list)) return [];

  const valid = [];
  const onlyLetters = /^[A-Z]+$/;

  for (let i = 0; i < list.length; i++) {
    const entry = list[i];
    if (typeof entry !== "string") continue;

    const word = entry.toUpperCase();
    if (word.length === length && onlyLetters.test(word)) {
      valid.push(word);
    }
  }

  return valid;
}

/**
 * Returns a shuffled copy of array (Fisher-Yates shuffle).
 * The original array is not changed.
 */
function shuffle(array) {
  const result = array.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

/**
 * Returns true if guess exists in validSet (a Set of uppercase words).
 */
function isValidWord(guess, validSet) {
  if (typeof guess !== "string" || !(validSet instanceof Set)) return false;
  return validSet.has(guess.toUpperCase());
}

/**
 * Scores a guess against a secret word using two-pass duplicate handling.
 * Returns an array of "correct", "present", or "absent" for each position.
 */
function scoreGuess(guess, secret) {
  const length = secret.length;
  const result = new Array(length).fill("absent");
  const remaining = {};

  // Pass 1: mark exact matches and count unmatched letters in secret
  for (let i = 0; i < length; i++) {
    if (guess[i] === secret[i]) {
      result[i] = "correct";
    } else {
      const ch = secret[i];
      remaining[ch] = (remaining[ch] || 0) + 1;
    }
  }

  // Pass 2: left to right, mark present if unmatched copies remain
  for (let i = 0; i < length; i++) {
    if (result[i] === "correct") continue;

    const ch = guess[i];
    if (remaining[ch] > 0) {
      result[i] = "present";
      remaining[ch] -= 1;
    }
  }

  return result;
}
