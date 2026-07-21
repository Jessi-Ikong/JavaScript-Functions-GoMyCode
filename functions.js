// ======================================
// STRING MANIPULATION FUNCTIONS
// ======================================

// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log("Reverse String:");
console.log(reverseString("Hello"));

// Count Characters
function countCharacters(str) {
  return str.length;
}

console.log("\nCount Characters:");
console.log(countCharacters("JavaScript"));

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

console.log("\nCapitalize Words:");
console.log(capitalizeWords("welcome to javascript"));

// ======================================
// ARRAY FUNCTIONS
// ======================================

// Find Maximum
function findMaximum(arr) {
  return Math.max(...arr);
}

// Find Minimum
function findMinimum(arr) {
  return Math.min(...arr);
}

const numbers = [12, 45, 2, 89, 34, 7];

console.log("\nMaximum Number:");
console.log(findMaximum(numbers));

console.log("\nMinimum Number:");
console.log(findMinimum(numbers));

// Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, current) => sum + current, 0);
}

console.log("\nSum of Array:");
console.log(sumArray(numbers));

// Filter Array
function filterArray(arr) {
  return arr.filter((num) => num > 20);
}

console.log("\nFiltered Array (Numbers > 20):");
console.log(filterArray(numbers));

// ======================================
// MATHEMATICAL FUNCTIONS
// ======================================

// Factorial
function factorial(num) {
  if (num === 0 || num === 1) {
    return 1;
  }

  let result = 1;

  for (let i = 2; i <= num; i++) {
    result *= i;
  }

  return result;
}

console.log("\nFactorial:");
console.log(factorial(5));

// Prime Number Check
function isPrime(num) {
  if (num <= 1) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

console.log("\nPrime Number Check:");
console.log(isPrime(17));

// Fibonacci Sequence
function fibonacci(n) {
  let sequence = [];

  let first = 0;
  let second = 1;

  for (let i = 0; i < n; i++) {
    sequence.push(first);

    let next = first + second;

    first = second;

    second = next;
  }

  return sequence;
}

console.log("\nFibonacci Sequence:");
console.log(fibonacci(10));
