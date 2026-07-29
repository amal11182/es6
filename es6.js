/**
 * CODEWARS CHALLENGE GUIDE — reference solutions (JavaScript)
 * =============================================================
 * These are working solutions for the 65 pre-selected problems
 * (worth the fixed 150 points). Signatures/edge cases can vary
 * slightly between the JS/Python/etc. versions on Codewars, so
 * double-check the exact kata description before submitting —
 * but these should get you unblocked fast.
 *
 * Paste each function into the Codewars editor for that kata,
 * run the tests, and submit. Solving them yourself on the site
 * is what actually earns the points.
 * =============================================================
 */

/* ======================= WARMING UP (Fundamentals) ======================= */

// 1. Vowel Count
const getCount = str => (str.match(/[aeiou]/gi) || []).length;

// 2. Even or Odd
const evenOrOdd = n => (n % 2 === 0 ? "Even" : "Odd");

// 3. Get the Middle Character
const getMiddle = s =>
  s.length % 2 === 0
    ? s.slice(s.length / 2 - 1, s.length / 2 + 1)
    : s[Math.floor(s.length / 2)];

// 4. Opposite number
const opposite = n => -n;

// 5. Mumbling
const accum = s =>
  s
    .split("")
    .map((c, i) => (c.toUpperCase() + c.toLowerCase().repeat(i)))
    .join("-");

// 6. You're a square!
const isSquare = n => Number.isInteger(Math.sqrt(n));

// 7. Disemvowel Trolls
const disemvowel = str => str.replace(/[aeiou]/gi, "");

// 8. Highest and Lowest
const highAndLow = numbers => {
  const nums = numbers.split(" ").map(Number);
  return `${Math.max(...nums)} ${Math.min(...nums)}`;
};

// 9. Exes and Ohs
const XO = s => {
  const t = s.toLowerCase();
  const x = (t.match(/x/g) || []).length;
  const o = (t.match(/o/g) || []).length;
  return x === o;
};

// 10. Square Every Digit
const squareDigits = num =>
  Number(
    String(num)
      .split("")
      .map(d => d * d)
      .join("")
  );

// 11. Shortest Word
const findShortest = s => Math.min(...s.split(" ").map(w => w.length));

// 12. Complementary DNA
const DNAStrand = dna =>
  dna.replace(/./g, c => ({ A: "T", T: "A", C: "G", G: "C" }[c]));

// 13. Descending Order
const descendingOrder = n =>
  Number(String(n).split("").sort((a, b) => b - a).join(""));

// 14. Sum of positive
const positiveSum = arr => arr.filter(n => n > 0).reduce((a, b) => a + b, 0);

// 15. Isograms
const isIsogram = str => {
  const letters = str.toLowerCase().split("").filter(c => /[a-z]/.test(c));
  return new Set(letters).size === letters.length;
};

// 16. List Filtering
const filterList = l => l.filter(x => typeof x === "number");

// 17. Find the smallest integer in the array
const findSmallestInt = arr => Math.min(...arr);

// 18. Sum of two lowest positive integers
const sumTwoSmallestNumbers = numbers => {
  const sorted = [...numbers].sort((a, b) => a - b);
  return sorted[0] + sorted[1];
};

// 19. Growth of a Population
function nbYear(p0, percent, aug, p) {
  let population = p0;
  let years = 0;
  while (population < p) {
    population = Math.floor(population + (population * percent) / 100 + aug);
    years++;
  }
  return years;
}

// 20. String repeat
const repeatStr = (repeat, string) => string.repeat(repeat);

/* ======================= ALGORITHMS ======================= */

// 21. Is this a triangle?
const isTriangle = (a, b, c) => {
  [a, b, c] = [a, b, c].sort((x, y) => x - y);
  return a + b > c;
};

// 22. Find the next perfect square!
const findNextSquare = sq =>
  Number.isInteger(Math.sqrt(sq)) ? (Math.sqrt(sq) + 1) ** 2 : -1;

// 23. Credit Card Mask
const maskify = cc =>
  cc.length <= 4 ? cc : "#".repeat(cc.length - 4) + cc.slice(-4);

// 24. Sum of odd numbers (row sums of a triangle of consecutive odd numbers)
function rowSumOddNumbers(n) {
  const start = n * (n - 1) + 1; // first odd number of row n
  let sum = 0;
  for (let i = 0; i < n; i++) sum += start + 2 * i;
  return sum;
}

// 25. Find the divisors!
function divisors(integer) {
  const divs = [];
  for (let i = 2; i < integer; i++) {
    if (integer % i === 0) divs.push(i);
  }
  return divs.length ? divs : `${integer} is prime`;
}

/* ======================= DATA TYPES ======================= */

// 26. Return Negative
const makeNegative = number => -Math.abs(number);

// 27. Remove First and Last Character
const removeChar = str => str.slice(1, -1);

// 28. Remove String Spaces
const noSpace = str => str.replace(/\s/g, "");

// 29. Convert boolean values to strings 'Yes' or 'No'
const boolToWord = bool => (bool ? "Yes" : "No");

// 30. Convert a Number to a String!
const numberToString = num => String(num);

/* ======================= NUMBERS ======================= */

// 31. Basic Mathematical Operations
function basicOp(operation, value1, value2) {
  switch (operation) {
    case "+":
      return value1 + value2;
    case "-":
      return value1 - value2;
    case "*":
      return value1 * value2;
    case "/":
      return value1 / value2;
  }
}

// 32. Sum of the first nth term of Series  1 + 1/4 + 1/9 + ... (rounded to 2dp)
function seriesSum(n) {
  let sum = 0;
  for (let i = 0; i < n; i++) sum += 1 / (i * 3 + 1);
  return sum.toFixed(2);
}

// 33. Keep Hydrated!
const litres = time => Math.floor(time * 0.5);

// 34. Century From Year
const century = year => Math.ceil(year / 100);

// 35. Beginner - Lost Without a Map
const maps = arr => arr.map(n => n * 2);

/* ======================= STRINGS ======================= */

// 36. Reversed Strings
const reverseStr = str => str.split("").reverse().join("");

// 37. String ends with?
const solutionEndsWith = (str, ending) => str.endsWith(ending);

// 38. Do I get a bonus?
function bonusTime(salary, bonus) {
  return `$${bonus ? salary * 2 : salary}`;
}

// 39. Abbreviate a Two Word Name
function abbrevName(name) {
  return name
    .split(" ")
    .map(w => w[0].toUpperCase())
    .join(".");
}

// 40. DNA to RNA Conversion
const DNAtoRNA = dna => dna.replace(/T/g, "U");

/* ======================= ARRAYS ======================= */

// 41. Counting sheep...
function countSheeps(arrayOfSheep) {
  return arrayOfSheep.filter(Boolean).length;
}

// 42. Ones and Zeros (binary array -> decimal)
const binaryArrayToNumber = arr => parseInt(arr.join(""), 2);

// 43. A Needle in the Haystack
const findNeedle = haystack => {
  const index = haystack.findIndex(x => x === "needle");
  return `found the needle at position ${index}`;
};

// 44. Remove the minimum
function removeSmallest(numbers) {
  if (numbers.length === 0) return [];
  const min = Math.min(...numbers);
  const idx = numbers.indexOf(min);
  return [...numbers.slice(0, idx), ...numbers.slice(idx + 1)];
}

// 45. Convert number to reversed array of digits
const digitize = n => String(n).split("").reverse().map(Number);

/* ======================= OBJECTS ======================= */

// 46. Make a function that does arithmetic!
function arithmetic(a, b, operator) {
  switch (operator) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "multiply":
      return a * b;
    case "divide":
      return a / b;
    default:
      return undefined;
  }
}

// 47. Regular Ball Super Ball
function ballType(ball) {
  return ball.type === "Ball" ? "regular" : "super";
}

// 48. Make them bark!
function bark(dog) {
  dog.action = "bark";
  return dog;
}

// 49. Add property to every object in array
function addKeyValue(arrayOfObjects, key, value) {
  arrayOfObjects.forEach(obj => (obj[key] = value));
  return arrayOfObjects;
}

// 50. FIXME: Get Full Name (fixed version)
function getFullName(obj) {
  return `${obj.firstName} ${obj.lastName}`;
}

/* ======================= BASIC LANGUAGE FEATURES ======================= */

// 51. Grasshopper - Summation
function summation(n) {
  return (n * (n + 1)) / 2;
}

// 52. Jenny's secret message (return the first letter of every word)
function response(msg) {
  return msg
    .split(" ")
    .map(w => w[0])
    .join("");
}

// 53. Function 1 - hello world
function greet() {
  return "hello world";
}

// 54. Count the Monkeys!
function monkeyCount(n) {
  const result = [];
  for (let i = 1; i <= n; i++) result.push(i);
  return result;
}

// 55. Are You Playing Banjo?
function areYouPlayingBanjo(name) {
  return name.toLowerCase().startsWith("r")
    ? `${name} plays banjo`
    : `${name} does not play banjo`;
}

/* ======================= CONDITIONAL STATEMENTS ======================= */

// 56. Find the capitals
function capitals(word) {
  const result = [];
  for (let i = 0; i < word.length; i++) {
    if (word[i] === word[i].toUpperCase() && /[A-Z]/.test(word[i])) {
      result.push(i);
    }
  }
  return result;
}

// 57. Plural
const plural = n => n !== 1;

// 58. Drink about (age-based drink suggestion — check exact kata wording)
function peopleWithAgeDrink(age) {
  if (age < 14) return "drink toddy";
  if (age < 18) return "drink coke";
  if (age < 21) return "drink beer";
  return "drink whisky";
}

// 59. Leonardo Dicaprio and Oscars
function oscar(actorList) {
  actorList.push("Leonardo DiCaprio wins");
  return actorList;
}

// 60. Switch/Case - Bug Fixing #6 (fixed: needs break statements)
function switchItUp(num) {
  let answer = "";
  switch (num) {
    case 0:
      answer = "zero";
      break;
    case 1:
      answer = "one";
      break;
    case 2:
      answer = "two";
      break;
    case 3:
      answer = "three";
      break;
    case 4:
      answer = "four";
      break;
    case 5:
      answer = "five";
      break;
    case 6:
      answer = "six";
      break;
    case 7:
      answer = "seven";
      break;
    case 8:
      answer = "eight";
      break;
    case 9:
      answer = "nine";
      break;
    default:
      answer = "unknown";
  }
  return answer;
}

/* ======================= LOOPS ======================= */

// 61. Sentence Smash
const smash = words => words.join(" ");

// 62. If you can't sleep, just count sheep!!
function countSheep(numberOfSheep) {
  let result = "";
  for (let i = 1; i <= numberOfSheep; i++) {
    result += `${i} sheep...`;
  }
  return result;
}

// 63. Double Char
function doubleChar(str) {
  return str
    .split("")
    .map(c => c + c)
    .join("");
}

// 64. Unfinished Loop - Bug Fixing #1 (fixed: correct loop condition)
function noBoringZeros(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) result.push(arr[i]);
  }
  return result;
}

// 65. Sum of numbers from 0 to N
function sumFromZeroToN(n) {
  let sum = 0;
  for (let i = 0; i <= n; i++) sum += i;
  return sum;
}

/* ======================= #CHANGING GEARS ======================= */

// 66. Multiples of 3 or 5
function solutionMultiples(number) {
  let sum = 0;
  for (let i = 1; i < number; i++) {
    if (i % 3 === 0 || i % 5 === 0) sum += i;
  }
  return sum;
}

// 67. Sum of Digits / Digital Root
function digitalRoot(n) {
  while (n >= 10) {
    n = String(n)
      .split("")
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return n;
}

// 68. Who likes it?
function likes(names) {
  switch (names.length) {
    case 0:
      return "no one likes this";
    case 1:
      return `${names[0]} likes this`;
    case 2:
      return `${names[0]} and ${names[1]} like this`;
    case 3:
      return `${names[0]}, ${names[1]} and ${names[2]} like this`;
    default:
      return `${names[0]}, ${names[1]} and ${names.length - 2} others like this`;
  }
}

// 69. Find The Parity Outlier
function findOutlier(integers) {
  const evens = integers.filter(n => n % 2 === 0);
  const odds = integers.filter(n => n % 2 !== 0);
  return evens.length === 1 ? evens[0] : odds[0];
}

// 70. Stop gninnipS My sdroW! (reverse words longer than 5 chars)
function spinWords(sentence) {
  return sentence
    .split(" ")
    .map(w => (w.length >= 5 ? w.split("").reverse().join("") : w))
    .join(" ");
}