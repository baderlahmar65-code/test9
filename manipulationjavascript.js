function reverse(str) {
  return str.split("").reverse().join("");
}
console.log(reverse("marhba"));
function count(str) {
  return str.length;
}
console.log(count("tkawenfigomycode"));
function capitalize(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
console.log(capitalize("tkawen fi go my code"));
function findMax(arr) {
  return Math.max(...arr);
}
console.log(findMax([4, 77, 100, 6, 9])); 
function findMin(arr) {
  return Math.min(...arr);
}
console.log(findMin([4, 77, 100, 6, 9]));
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([1, 2, 3, 4, 5]));
function filterArray(arr, condition) {
  return arr.filter(condition);
}
console.log(filterArray([1, 2, 3, 4, 5, 6], num => num % 2 === 0));
function factorial(n) {
  if (n < 0) return "Factorial is not defined for negative numbers";

  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}
console.log(factorial(5));
function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}
console.log(isPrime(7)); 
console.log(isPrime(10));
function fibonacci(n) {
  if (n <= 0) return [];

  if (n === 1) return [0];

  let sequence = [0, 1];

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}
console.log(fibonacci(10));
