// Find the longest unbroken run of equal letters.
// If two runs tie, return the earlier one.
// Time complexity: O(N)
// Space complexity: O(1)

function solution(S) {
  if (S.length === 0) return ["", 0];

  let bestLetter = S[0];
  let bestLength = 1;
  let currentLength = 1;

  for (let i = 1; i < S.length; i++) {
    if (S[i] === S[i - 1]) {
      currentLength++;
    } else {
      currentLength = 1;
    }

    if (currentLength > bestLength) {
      bestLength = currentLength;
      bestLetter = S[i];
    }
  }

  return [bestLetter, bestLength];
}

// Tests
console.log(solution("AAABCCDDDD"));
console.log(solution("AABB"));
console.log(solution("A"));
console.log(solution(""));
