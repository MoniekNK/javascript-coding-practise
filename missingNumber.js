// Idea: porównaj sumę 1..(N + 1) z sumą elementów tablicy
// Złożoność: O(N) czas, O(1) pamięć

function solution(A) {
  const n = A.length;
  const expectedSum = ((n + 1) * (n + 2)) / 2;

  let actualSum = 0;
  for (const num of A) {
    actualSum += num;
  }

  return expectedSum - actualSum;
}

// Testy lokalne — na Codility wklejasz tylko funkcję solution(A) wyżej
console.log(solution([2, 3, 1, 5]), "-> 4");
console.log(solution([]), "-> 1");
console.log(solution([1]), "-> 2");
console.log(solution([2]), "-> 1");
console.log(solution([2, 3, 4, 5]), "-> 1");
console.log(solution([1, 2, 3, 4]), "-> 5");
