// Two Sum
// Given an array of integers nums and an integer target,
// return true if there are two numbers in the array
// that add up to target. Otherwise, return false.
// You cannot use the same element twice.

function solution(nums, target) {
  const seen = new Set();
  for (const num of nums) {
    const missing = target - num;
    if (seen.has(missing)) {
      return true;
    }
    seen.add(num);
  }
  return false;
}
console.log(solution([2, 7, 11, 15], 9));
