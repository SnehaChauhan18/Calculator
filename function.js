// // Practice set 01: Function

// // 01: Write a function sayHello() that prints "Hello, World!". Call it 3 times.
// function sayHello (){
//     console.log("Hello, World!");
// }
// sayHello();
// sayHello();
// sayHello();

// // 02: Create a function addNumbers(a,b) that returns the sum of two numbers. Test it with 5 and 7.

// function add(a,b){
//     return a+b;
// }
// let sum = add (5,7);
// console.log(sum);

// // 03: Make a function isEven(num) that returns true if a number is even, otherwise false. Test with 10 and 15.

// function isEven(num){
//     return num % 2 === 0;
// }
// console.log(isEven(10));
// console.log(isEven(15));

// // 04: Write a function greetUser(name = "Guest") that prints "Welcome, <name>!" using default parameter if no name is given.

// function greetUser(name = "Guest"){
//     console.log(`Wellcome, ${name}!`);
// }
// greetUser("Sneha");
// greetUser();

// // 05: Write a function multiply(a, b = 1) that multiplies two numbers.If the second number is not given, multiply by 1.

// function multiply(a,b=1){
//     return a * b;
// }
// let calculate = multiply(8);
// console.log(calculate);

// // 06: Create an arrow function square(num) that returns the square of a number. Test with 9.

// let square = (x) => x*x;
// console.log(square(9));

// // 07: Write a function reverseString(str) that takes a string and returns it reversed. _Test with "JavaScript" -> "tpircSavaJ".

// function reverseString (str){
//     return str.split("").reverse().join("");
// }
// console.log(reverseString("JavaScript"));

// // 08: Create a function calculateArea(length, width) that returns the ares of a rectangle. Test with length = 5, width = 3.

// function calculateArea(length, width){
//     return length*width;
// }
// let areaOfRectangle = calculateArea(5,3);
// console.log(areaOfRectangle);

// // Practice set 02: Functions

// // 01: Write a function findMax(a, b, c) that returns the largest of three numbers (Example: findMax(4, 9, 2)->9)

// function findMax(a, b, c){
//     return Math.max(a,b,c); //easiest way
// }
// let maxNum = findMax(4, 9, 2);
// console.log(maxNum);

// // OR (Beginner alternative without Math.max)

// function findmax(a,b,c){
//     let max = a;
//     if (b > max) max = b;
//     if (c > max) max = c;
//     return max;
// }
// let max = findmax(4,10,2)
// console.log(max);

// // 02: Create a function repeatString(str, times) that repeats a string a given number of times. (Example: repeatStirng("Hi",3) -> "HiHiHi")

// function repeatString(str , times){
//     return str.repeat(times);
// }
// console.log(repeatString("Hi", 3)); 

// // OR(Without .repeat)

// function repeatstring(str,times){
//     let result = "";
//     for (let i = 0; i < times; i++){
//         result += str;
//     }
//     return result;
// }
// console.log(repeatstring("Hi",3));

// // 03: Write a function countVowels(str) that returns the number of vowels (a,e,i,o,u) in a string. (Example: countVowels("JavaScript") -> 3)

// function countVowel (str){
//     let vowel = "aeiouAEIOU";
//     let count = 0;
//     for(let char of str){
//         if(vowel.includes(char)){
//             count++;
//         }
//     }
//     return count;

// }
// console.log(countVowel("JavaScript"));

// // 04: Make a function isPalindrome (str) that returns true if the string is a palindrome otherwise false. (Example: isPalindrome("madam")->true).

// function isPalindrome(str){
//     let reversed = str.split("").reverse().join("");
//     return str === reversed;
// }
// console.log(isPalindrome("madam")); //True

// console.log(isPalindrome("hello")); //False

// // 05: Create a function convertTemperture(celsius) that converts Celsius to Fahrenheit. Formula: F = (C*9/5)+32. (Example: convertTemerature(0)->32).

// function convertTemprature(celsius){
//     return (celsius * 9 / 5) + 32;
// }
// console.log(convertTemprature(0)); //32
// console.log(convertTemprature(25)); //77

// // 06: Write a function factorial(n) that returns the factorial of a number using loop. (Example: factorial (5)->120)

// function factorial(n){
//     let result = 1;
//     for(let i = 1; i <= n; i++){ 
//     result *= i;
//     }
//     return result;
// }
// let n = factorial(5);
// console.log(n);

// // Practice set 03: Function

// // 01: Basic Function (No Parameter). Write a function greetUser() that simply prints "Welcome to JavaScript Practice!" when called.

// function greetUser(){
//     console.log("Welcome to JavaScript Practice!");
// }
// greetUser();

// // 02: Function with Parameter. Write a function areaofRectangle(length, width) that calculates and returns the area of a rectangle.

// function areaOfRectangle(length, width){
//     return length*width;
// }
// let sum = areaOfRectangle(4, 2);
// console.log(sum);

// // 03: Function with Return Value. Write a function isEven(num) that returns true if the number is even, otherwise false.

// function isEven(num){
//     return num % 2 === 0;
// }
// console.log(isEven(4));
// console.log(isEven(3));

// // 04: Function with Default Parameter. Write a function is not given, use 2 by default. (Example: -power(3)->9 -power(3, 3)->27)

// function power(base, exponent = 2){
//     return base ** exponent;
// }
// console.log(power(3));
// console.log(power(3,3));

// // 05: Arrow Function. Create an arrow function sumNumbers = (a, b) => ... that returns the sum of two numbers.

// let sumNumber = (a, b) => a + b;
// console.log(sumNumber(2, 4));

// // 06: Multiple Uses. Write a function calculateGrade(marks) that: -Return "A" if marks >= 90 -Return "B" if marks >= 75 -Return "C" if marks >=50 -Return "F" otherwise

// function calculateGrade (marks){
//     if(marks >= 90){
//         return "A";
//     }else if (marks >= 75){
//         return "B";
//     }else if(marks >= 50){
//         return "C";
//     }else{
//         return "F";
//     }
// }
// let grade = calculateGrade(90);
// console.log(grade);

// // Practice set 04: Function

// // 01: Currency Converter (Function with Parameter & Return). Write a function convertToINR(dollars) that converts US dollers to Indian Rupees. Use the rate 1 USD = 83 INR. (Example: convertToINR(5) -> 415)

// function convertToINR(dollers){
//     return dollers*83;
// }
// console.log(convertToINR(3));

// // 02:Greeting with name (Defalut Parameter). Write a function greet(name = "Guest") that prints: -"Hello, Guest!" if no name is passed. -"Hello, Sneha!" if "Sneha" is passed.

// function greet(name = "Guest"){
//     console.log(`Hello,${name}!`);
// }
// greet();
// greet("sneha");

// // 03: Shopping Cart Total (Function with Multiple Parameters). Write a function calculateTotal(price, quantity) that returns the total cost. (Example: calculateTotal(250, 3) ->750)

// function calculateTotal(price, quantity){
//     return quantity*price;
// }
// let total = (calculateTotal(250,3));
// console.log(total);

// // 04: Check Prime Number (Function with Return). Write a function isPrime(num) that returns true if the number is prime, otherwise false. (Example: isPrime(7) -> true).

// function isPrime(num){
//     if(num < 2) return false;
//     for(let i = 2; i < num; i++){
//         if(num % i === 0){
//             return false;
//         }
//     }
//     return true;
// }
// console.log(isPrime(2));
// console.log(isPrime(4));

// // 05: Area of Circle (Arrow Function). Create an arrow function circleArea = (radius) => ... that returns the area of a circle. Formula: Area = Pi * r^2 (Use Math.Pi for Pi)

// let circleArea = (radius) => Area = Math.PI * radius*radius;
// console.log(circleArea(2));

// // 06: Password Strength Checker. Write a function checkPassword(password) that returns: -"Strong" if length_> 8 and contains a number. -"Weak" otherwise (Hint :Use regex: /\d/ to check if a number exists).

// function checkPassword (password){
//     if (password.length >= 8 && /\d/.test(password)){
//         return "strong";
//     }else{
//         return "Weak";
//     }
// }
// console.log(checkPassword("Sneha"));
// console.log(checkPassword("SnehaChauhan1234"));

// // Practice Set 05: Function

// // 01: Factorial Calculater (function with loop): Write a function factorial(n) that return the factorial of a number. (Example: factorial(5)-> 120)

// function factorial (n){
//     let result = 1;
//     for(let i = 1; i <= n; i++){
//         result *= i;
//     }
//     return result;
// }
// let n = factorial(5);
// console.log(n);

// // 02: Find the maximum (Function with loop) Write a function findMax(a, b, c) that returns the largest of three numbmers. (Example: findMax (3, 7, 5)-> 5)

// function findMax(a, b, c){
//     let max = a;
//     if(b > max) max = b;
//     if(c > max) max = c;
//     return max;
// }
// let max = findMax(3, 7, 5);
// console.log(max);

// // 03: Reverse String(Function with Return) Write a function reverseString(str) that take a string and returns it reversed. (Example: reverseString("sneha") -> ahens)

// function reverseString(str){
//     return str.split("") .reverse().join("");
// }
// let reverse = (reverseString("sneha"));
// console.log(reverse);

// // 04: Temprature Converter (Function with default parameter). write a function toCelsius(fahremheit, round = false) that converts Fahrenheit to Celsius. -If round is true, return the value rounded to the nearest integer. -Otherwise, return the exact value. (Example: -toCelcius(98.6) -> 37.0   -toCelsius(98.6,true)-> 37)

// function toCelsius(fahrenheit, round = false){
//     let celsius = (fahrenheit - 32) * 5/9;
//     if(round){
//         return Math.round(celsius);
//     }
//     return celsius;
// }
// console.log(toCelsius(98.6));
// console.log(toCelsius(98.6, true));

// // 05: Square to Cube (Arrow Function). Create two arrow function: - square = (n) =>... that return the square of a number - cube = (n) =>... that return the cube of a number (Example: square(4) -> 16, cube(3) ->27)

// let square = (n) => n*n;
// let cube = (n) => n*n*n;
// console.log(square(4));
// console.log(cube(3));

// // 06: Word Counter (function with return). Write a function countWords(sentence) that count how many word are in a given sentence. (Example: countwords("JavaScript makes you stronger")->4).

// function countWords(sentence){
//     let word = sentence.trim().split(" ");
//     return word.length;
// }
// console.log(countWords("JavaScript makes you stronger"));

// // Practice set 06: Function 

// // 01: Sum of Digits (function with loop & retern) Write a function sumOfDigits(num) that returns the sum of all digits. (Example: sumOfDigits (1234) -> 10)

// function sumOfDigits(num) {
//     let sum = 0;
//     for (let digits of num.toString()) { // convert number -> string -> iterate digits
//         sum += Number(digits);
//     }
//     return sum; // return after loop ends
// }
// let newSum = sumOfDigits(1234);
// console.log(newSum);

// // 02: Multiplication Table (Function with Parameter) Write a function printTable(n) that prints the multiplication table pf n (from 1 to 10). (Example: printTable(5)-> 5 * 1 = 5 , 5 * 2 = 10 ....... 5 *10 = 50)

// function printTable(n) {
//     for (let i = 1; i <= 10; i++) {
//         console.log(`${n} * ${i} = ${n * i}`);
//     }
// }
// printTable(5);

// // 03:  Check Perfect Number (Return Function). A Perfect number is a number whose sum of proper divisors equals the number itself. Write a function isPerfect(num) that returns true if the number is perfect. (Example: isPerfect(6) -> true(because divisors 1+2+3 = 6))

// function isPerfect(num){
//     let sum = 0;
//     for(let i = 1; i < num; i++){
//         if(num % i === 0){
//             sum += i;
//         }
//     }
//     return sum === num;
// }
// console.log(isPerfect(6));
// console.log(isPerfect(28));
// console.log(isPerfect(12));

// // 04: Default Greeting (Function with Default Parameter) Write a function sayHello(name = "Friend") that prints: -"Hello, Friend!" If no name is given  -"Hello, Sneha!" if "Sneha" is passed.

// function sayHello(name = "Friend") {
//     console.log("Hello," + name + "!");
// }
// sayHello();
// sayHello("Sneha");

// // 05: Average of Number (Arrow Function) Write an arrow function average = (a, b, c) =>... that returns the average of three numbers. (Example: average(3, 6, 9) -> 6)

// let average = (a, b, c) => (a + b + c) / 3;
// console.log(average(3, 6, 9));

// // 06: Count Consonents (Function with Return) write a function countConsonants(str) that count how many consonants are in a string. (Example: countConsonants("JavaScript")->7)

// function countConsonants(str) {
//     let vowels = "aeiou";
//     let count = 0;
//     for (let char of str.toLowerCase()) { // iterate string, not functon
//         if (char >= 'a' && char <= 'z' && !vowels.includes(char)) {
//             count++;
//         }
//     }
//     return count;
// }
// let sentence = (countConsonants("JavaScript"));
// console.log(sentence);

// // Practice set 07: Function with Arrays

// // 01: Find Maximum (Function with Return) Write a function findMax(arr) that takes an array of numbers and returns the largest number. (Example:findMax[3, 7, 2, 9, 5]->9)

// function findMax(arr) {
//     return Math.max(...arr);
// }
// console.log(findMax([4, 7, 2, 9, 5]));

// // 02: Even Numbers Only (Function + Loop) write a function getEvenNumber(arr) that returns a new array with only even numbers from the given array. (Example: getEvenNumbers([1,23,4,5,6])-> [2,4,6])

// function getEvenNumbers(arr) {
//     let evens = [];
//     for (let i of arr) {
//         if (i % 2 === 0) {
//             evens.push(i);
//         }
//     }
//     return evens;
// }
// let num = (getEvenNumbers([1, 2, 3, 4, 5, 6]));
// console.log(num);

// // 03: Sum of Array(Function with Parameter & Return) Write a function sumArray(arr) that returns the sum of all numbers in an array. (Example: sumArray([10, 20, 30]) -> 60)

// function sumArray(arr) {
//     let sum = 0;
//     for (let digit of arr) {
//         sum += digit;
//     }
//     return sum;
// }
// let sums = (sumArray([10, 20, 30]));
// console.log(sums);

// // 04: Reverse Array (Arrow Function) Write an arrow function reverseArray = (arr) => ... that returns the reversed array. (Example: reverseArray([1,2,3,4]) -> [4,3,2,1]);

// let reverseArray = (arr) => arr.reverse();
// console.log(reverseArray([1, 2, 3, 4]));

// // 05: Search Element (Function with Return) Write a function searchElement(arr, element) that checks if the element exists in the array. Return true if found, otherwise false.(Example: searchElement([1,2,3,4],3)->true)

// function searchElement(arr, element) {
//     return arr.includes(element);
// }
// console.log(searchElement([1,2,3,4],3));
// console.log(searchElement([1,2,3,4],7));

// // 06: Average of Array (Function with Return) Write a function averageArray(arr) that calculates and returns the average of all numbers in the array. (example: averageArray([10,20,30,40])->25)

// function averageArray(arr) {
//     let sum = 0;
//     for(let num of arr){
//         sum += num;
//     }
//     return sum / arr.length;
// }
// let array = (averageArray([10, 20, 30, 40]));
// console.log(array);

// // Practice Set 08: Function

// // 01: Smallest Number in Array. (Write a function findMin(arr) that returns the smallest number in an array.) (Example: findMin([8, 3, 5, 2, ])->2)

// function findMin(arr){
//     return Math.min(...arr);
// }
// console.log(findMin([8, 3, 5, 2]));

// // 02: Remove Duplicates. (Write a function removeDuplicates(arr) that remove the new array with duplicate removed.)(Example: removeDuplicates([1,2,2,3,4,4,5])->[1,2,3,4,5]).

// function removeDuplicates(arr){
//     let unique = [];
//     for(let item of arr){
//         if(!unique.includes(item)){
//             unique.push(item);
//         }
//     }
//     return unique;
// }
// console.log(removeDuplicates([1,2,2,3,4,4,5]));

// // 03: String Reversal (Write a function reverseString(str) that returns the reversed string) (Example: reverseString("Sneha")->"ahenS")

// function reverseString(str){
//     let reverse = str.split("").reverse().join("");
//     return reverse;
// }
// console.log(reverseString("sneha"));

// // 04: Count Words in Sentence (Write a function countWords(sentence) that counts how many words are in the sentence.) (Example: countWords("I love JavaScript")->3)

// function countWords(sentence){
//     return sentence.trim().split(" ").length;
// }
// console.log(countWords("I love JavaScript"));

// // 05: Palindrome Check (Write a function isPalindrome(str) that check weather a string is a palindrome (same forword and backword)). (Example: isPalindrome("level")->true) (Example: isPalindrome("sneha")->false).

// function isPalindrome (str){
//     let reversed = str.split("").reverse().join("");
//     return str === reversed;
// }
// console.log(isPalindrome("level"));
// console.log(isPalindrome("sneha"));

// // 06: Find Second largest number (Write a function secondLargest(arr) that retrn the second largest number in an array)(Example: secondLargest([10, 20, 4, 45, 99])->45)

// function secondLargest(arr){
//     let unique = [...new Set(arr)]; //remove duplicate
//     unique.sort((a,b) => b - a); //sort in descending
//     return unique[1];
// }
// console.log(secondLargest([10, 20, 4, 45, 99])); 

// // 07: Character Frequency (write a function charFrequency(str) that return an object showing how many times each character appears).

// function charFrequency(str){
//     let freq = {};
//     for(let num of str){
//         freq[num] = (freq[num] || 0) +1;
//     }
//     return freq;
// }
// console.log(charFrequency("hello"));

// // Practice Set 09: function

// // 01: Factorial function (Write a function factorial(n) that return the factorial of a number). (Example: factorial(5) -> 120).

// function factorial(n) {
//     let factorial = 1;
//     for (let i = 1; i <= n; i++) {
//         factorial *= i;
//     }
//     return factorial;
// }
// console.log(factorial(5));

// // 02: Count vowels in a string (write a function countVowel(str) that counts how many vowels(a,e,i,o,u) are in a string). (Example: countVowels("sneha")->2)

// function countVowel(str) {
//     let vowels = "a,e,i,o,u";
//     let count = 0;
//     for (let char of str.toLowerCase()) {
//         if (char >= 'a' && char <= 'z' && vowels.includes(char)) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countVowel("sneha"));

// // 03: Title case converter (write a function toTitleCase(sentence) that converts a sentence so that the first letter of each word is capitalized). (Example: toTitleCase("i love javascript") -> "I Love JavaScript")

// function toTitleCase(sentence) {
//     return sentence
//         .split(" ")
//         .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//         .join(" ");
// }
// console.log(toTitleCase("i love javascript"));

// // 04: Find Prime Number in range (write a function getPrimes(n) that returns all prime number up to n.)(Example: getPrimes(10) -> [2,3,5,7])

// function getPrime(n) {
//     let primes = [];
//     for (let num = 2; num <= n; num++) {
//         let isPrime = true;
//         for (let i = 2; i <= Math.sqrt(num); i++) {
//             if (num % i === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//         if (isPrime) {
//             primes.push(num);
//         }
//     }
//     return primes;
// }
// console.log(getPrime(10));

// // 05: Merge and sort array (write a function mergeSortArray (arr1, arr2) that merges two arrays and returns a sorted array (ascending). Example:mergeSortArrays([3,1,4],[7,2])->[1,2,3,4,7])

// function mergeSortArray(arr1, arr2) {
//     return [...arr1, ...arr2].sort((a,b) => a - b);
// }
// console.log(mergeSortArray([3, 1, 4], [7, 2]));

// // 06: Anagram checker (write a function is Anagram(str1, str2) that checks if two strings are anaggrams (same letters in any order).) (Example: -iaAnagram("listen","silent")-> True  -isAnagram("sneha","ahens") ->True  -isAnagram("hello","world")-> false).

// function isAnagram(str1, str2){
//     let s1 = str1.toLowerCase().split("").sort().join("");
//     let s2 = str2.toLowerCase().split("").sort().join("");
//     return s1 === s2;
// }
// console.log(isAnagram("listen","silent"));
// console.log(isAnagram("sneha","nehas"));
// console.log(isAnagram("hello","world"));

// // 07: Fibonacci Sequence (Write a function fibonacci(n) that returns an array of the first n Fibonacci numbers.) (Example: fibonacci(5) -> [0,1,1,2,3])

// function fibonacci(n){
//     let fib = [0, 1];
//     for(let i = 2; i < n; i++){
//         fib.push(fib[i-1] + fib[i-2]);
//     }
//     return fib.slice(0, n);
// }
// console.log(fibonacci(5));

// // Practice set 10: Function

// // 01: Power Function (Write a function power(base, exponent) that calculates the power of a number.) (Example: power(2, 3)->8)

// function power(base, exponents){
//     return base ** exponents; // or Math.pow(base, exponent)
// }
// console.log(power(2,3));

// // 02: Min and Max finder (Write a function findMinMax(arr) that returns the minimum and maximum value from an array.) (Example: findMinMax([4,7,1,9,3])-> {min: 1, max: 9}).

// function findMinMax(arr){
//     let min = Math.min(...arr);
//     let max = Math.max(...arr);
//     return {min, max};
// }
// console.log(findMinMax([4,7,1,9,3]));

// // 03: character frequency counter (Write a function charFrequency(str) that count how many times each character appears in a string) (Example: charFrequency("apple") -> {a:1, p:2, l:1, e:1})

// function charFrequency (str){
//     let charCount = {};
//     for(let char of str){
//             if(charCount[char]){
//                 charCount[char]++;
//             }else{
//                 charCount[char] = 1;
//             }
//     }
//     return charCount;
// }
// console.log(charFrequency("apple"));

// // OR 

// function charfrequency(str){
//     let charcount = {};
//     for(let char of str){
//         charcount[char] = (charcount[char] || 0) +1;
//     }
//     return charcount;
// }
// console.log(charfrequency("apple"));

// // 04: Palindrome sentence checker (write a function isSentencePalindrome(sentence) that checks if a sentence is a palindrome ignoring spaces, punctuation, and case.) (Example: isSentencePalindrome("Never odd or even")->true)

// function isSentencePalindrome(sentence){
//     let cleaned = sentence.toLowerCase().replace(/[^a-z0-9]/g, "");
//     let reversed = cleaned.split("").reverse().join("");
//     return cleaned === reversed;
// }
// console.log(isSentencePalindrome("Never odd or even"));

// // 05: Higher-Order function -- Apply twice (Write a function applyTwice(fn, value) that pplies a given function two times to a value.) (example: function double(x){return x * 2;} applyTwice(double, 5) ->20 )

// function applyTwice(fn, value){
//     return fn(fn(value));
// }
// function double(x){return x*2;}
// console.log(applyTwice(double, 5));

// // Practice set 11: Function

// // 01: Sum of digits (Write a function (sumDigits(num)) that returns the sum of all digits in a number.) (Example: sumOfDigits(1234) ->10)

// function sumOfDigits(num){
//     let sum = 0;
//     for(let digit of num.toString()){
//         sum+= Number(digit);
//     }
//     return sum;
// }
// console.log(sumOfDigits(12345));

// // 02: Remove spaces from string (Write a function removeSpaces(str) that removes all spaces from a sring.) (Example: removeSpaces("I love JS")->"IloveJS")

// function removeSpace(str){
//     let result = str.split(" ").join("");
//     return result;
// }
// console.log(removeSpace("I Love JavaScript"));

// // 03: Array Aversge (Write a function arrayAverage(arr) that returns the average value of an array.) (Example: arrayAverage([10,20,30]-> 20)

// function arrayAverage(arr){
//     let sum = 0;
//     for(let num of arr){
//         sum += num;
//     }
//     return sum/arr.length;
// }
// console.log(arrayAverage([10,20,30]));

// // 04:Count occurences (Write a function countOccurrences(arr, value)that counts how many times a specific value appears in an array.)(Example: countOccurrenes([1,2,3,2,2,4], 2)->3)

// function countOccurrences(arr, value){
//     let count = 0;
//     for(let num of arr){
//         if(num === value){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countOccurrences([1,2,3,2,2,4],2));

// // 05: Capitalize first letter of sentence (Write a function capitalizeSentence(sentence) that capitalizes the first letter of the sentence.) (Example: capitalizeSentence("hello world") -> "Hello Worls")

// function capitalizeSentence(sentence){
//     return sentence.charAt(0).toUpperCase()+ sentence.slice(1);
// }
// console.log(capitalizeSentence("hello world"));

// // 06: Check Perfect Number (Write a function isPerfectNumber(n) that check if a number is a perfect number(sum of its divisors equals the number).(Example: isPerfectNumber(6) ->true (1+2+3=6))

// function isPerfectNumber(n){
//     let sum = 0;
//     for(let i = 1; i < n; i++){
//         if(n % i === 0){
//             sum += i;
//         }
//     }
//     return sum === n;
// }
// console.log(isPerfectNumber(6));
// console.log(isPerfectNumber(14));
// console.log(isPerfectNumber(10));
// console.log(isPerfectNumber(28));

// // 07: Find longest word in sentence (write a function findLongestWord(sentence) that finds and return the longest word in a sentence.) (Example: findLongestWord("I love JavaScript Programming")->"Programming")

// function findLongestWord(sentence){
//     let words = sentence.split(" ");
//     let longestWord = "";
//     for(let word of words){
//         if(word.length > longestWord.length){
//             longestWord = word;
//         }
//     }
//     return longestWord;
// }
// console.log(findLongestWord("i love javascript programming"));

// // Practice set 12: Function

// // 01: Factorial using Recursion (Write a function factorial(n) that returns the factorial of a number using recursion.) (Example: factorial(5)->120)

// function factorial(n){
//     let factorials = 1;
//     for(let i = 1; i <= n; i++){
//         factorials *= i;
//     }
//     return factorials;
// }
// console.log(factorial(5));

// // Factorial using recursive

// function fact(n){
//     if(n === 0 || n === 1){
//         return 1;
//     }
//     return n * fact(n - 1);
// }
// console.log(fact(5));

// // 02: Fibonacci Sequence (n terms) write a function fibonacci(n) that prints the first n terms of the fibonacci sequence. Example: fibonacci(6)->

// function fibonacci(n){
//     let fib = [0, 1];
//     for(let i = 2; i < n; i++){
//         fib.push(fib[i-1] + fib [i-2]);
//     }
//     return fib.slice(0, n);
// }
// console.log(fibonacci(6));

// // 03: Reverse Words in asentence (Write a function reverseWords(sentence) that reverses the words in a sentence.) (Example: reverseWords("I love JavaScript")->"JavaScript love I")

// function reverseWords(sentence){
//     let reversed = sentence.split(" ").reverse()
//     .join(" ");
//     return reversed;
// }
// console.log(reverseWords("I love JavaScript"));

// // 04: Unique values from array (write a function uniqueArray(arr) that removes duplicate values from an array.) (Example: uniqueArray([1,2,2,3,4,4,5])->[1,2,3,4,5])

// function uniqueArray(arr){
//     let unique = [];
//     for(let num of arr){
//         if(! unique.includes(num)){
//             unique.push(num);
//         }
//     }
//     return unique;
// }
// console.log(uniqueArray([1,2,2,3,4,4,5]));

// // Sorter way using Set

// function uniquearray(arr){
//     return [...new Set(arr)];
// }
// console.log(uniquearray([1,2,2,3,4,4,5]));

// // 05: Calculate using switch.(Write a function calculator(a,b,operator) that perform basic operations(+,-,*,/) using swich case) (Example: calculator(10, 5, "*")->50)

// function calculator(a, b, operator){
//     switch(operator){
//         case "+":
//             return a + b;
//         case "-":
//             return a - b;
//         case "*":
//             return a * b;
//         case "/":
//             return b !== 0? a/b: "Error: Division by Zero";
//         default:
//             return "Invalid operator";
//     }
// }
// console.log(calculator(10, 5, "+"));
// console.log(calculator(10, 5, "-"));
// console.log(calculator(10, 5, "*"));
// console.log(calculator(10, 5, "/"));

// // Practice set 13: Function

// // 01: Palindrome check (Write a function isPalindrome(str) that checks if a given string is a palindrome.) (Example: isPalindrome("madam")->true)

// function isPalindrome(str){
//     let reversed = str.split("").reverse().join("");
//     return str === reversed;
// }
// console.log(isPalindrome("madam"));

// // 02: Find Min & Max in Array (Write a function findMinMax(arr) that returns the minimum and maximum values from an array.) (Example: findMinMax([3,7,2,9,4])->{min:2, max:9}).

// function findMinMax(arr){
//     let min = Math.min(...arr);
//     let max = Math.max(...arr);
//     return {min,max};
// }
// console.log(findMinMax([3,7,2,9,4]));

// // 03: Power function (write a function power(base, exponent) that calculates base^exponent without using Math.pow().) (Example: power(2,3)->8)

// function power(base, exponent){
//     return base ** exponent;
// }
// console.log(power(2,3));

// // Without Math.pow

// function power(base, exponent){
//     let result = 1;
//     for(let i = 1; i <= exponent; i++){
//         result *= base;
//     }
//     return result;
// }
// console.log(power(2, 3));

// // 04: Vowel counter (Write a function countVowels(str) that counts the number of vowels in a string.) (Example: countVowels("JavaScript")->3)

// function countVowel(str){
//     let vowel = "aeiou";
//     let count = 0;
//     for(let char of str.toLowerCase()){
//         if(vowel.includes(char)){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countVowel("JavaScript"));

// // 05: Random Number in Range (write a function randomInRange(min, max) that generates a random integer between min and max (inclusive).) (Example: randomInRange(1, 10)->7 (any random number between 1 and 10))

// function randomInRange(min, max){
//     return Math.floor(Math.random() * (max - min + 1)) + min;
// }
// console.log(randomInRange(1, 10));

// // Practice set 14: Function

// // 01: Sum of Even numbers (Write a function sumEvenNumbers(arr) that return the sum of all even numbers in an array.) (Example: sumEvenNumbers ([1,2,3,4,5,6]));

// function sumEvenNumbers(arr) {
//     let sum = 0;
//     for (let num of arr) {
//         if (num % 2 === 0) {
//             sum += num;
//         }
//     }
//     return sum;
// }
// console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6]));

// // 02: Find second largest (write a function secondLargest(arr) that return the second largest number in an array) (Example: secondLargest([10, 20, 4, 45, 99])->45)

// function secondLargest(arr) {
//     let unique = [...new Set(arr)]; //remove duplicate.
//     unique.sort((a, b) => b - a); //sort i descending.
//     return unique[1];
// }
// console.log(secondLargest([10, 20, 4, 45, 99]));

// // 03: charcter frequency counter (write a function charFrequency(str) that counts the frequency of each character in a string and returns an object.) (exmaple: charFrequency("hello") -> {h:1, e:1, l:2, o:1})

// function charFrequency(str) {
//     let charCount = {};
//     for (let char of str) {
//         charCount[char] = (charCount[char] || 0) + 1
//     }
//     return charCount;
// }
// console.log(charFrequency("hello"));

// // 04: Remove duplicate from string (write a function removeDuplicateChar(str) that removes duplicate characters from a string.) (example: removeDuplicateChars("programming")->"progamin")

// function removeDuplicateChars(str) {
//     let unique = [];
//     for (let char of str) {
//         if (!unique.includes(char)) {
//             unique.push(char);
//         }
//     }
//     return unique.join("");
// }
// console.log(removeDuplicateChars("programming"));

// // 05: Find prime number in range (Write a function findPrimes(n) that returns all prime numbers from 1 to n.) (example: findPrimes(10) -> [2,3,5,7])

// function findPrimes(n) {
//     let primes = [];
//     for (let num = 2; num <= n; num++) {
//         let isPrime = true;
//         for (let i = 2; i <= Math.sqrt(num); i++) {
//             if (num % i === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//         if(isPrime) primes.push(num);
//     }
//     return primes;
// }
// console.log(findPrimes(10));

// // Practice set 15: function 

// // 01: Factorial (using function with loop) (write a function factorial(n) that returns the factorial of n.) (Example: factorial(5) -> 120)

// function factorial(n){
//     let fact = 1;
//     for(let i = 1; i <= n; i++){
//         fact *= i;
//     }
//     return fact;
// }
// console.log(factorial(5));

// // 02: Reverse string (using function with parameter & return) (write a fuunction reverseString(str) that returns the reverse of a string.) (Example: reverseString("hello")->"olleh")

// function reverseString(str){
//     let reversed = str.split("").reverse().join("");
//     return reversed;
// }
// console.log(reverseString("hello"));

// // 03; Find average of array (function with parameter & return) (write a function averageArray(arr) that returns the average of all numbers in the array.) (Example: averageArray([10,20,30])->20)

// function averageArray(arr){
//     let sum = 0;
//     for(let num of arr){
//         sum += num;
//     }
//     return sum / arr.length;
// }
// console.log(averageArray([10,20,30]));

// // 04: Check prime(function with return value) (write a function isPrime(num) that checks whether a number is prime or not) (Example: isPrime(7) -> true)

// function isPrime(num){
//     if(num < 2) return false;
//     for(let i = 2; i < num; i++){
//         if(num % i === 0){
//             return false;
//         }
//     }
//     return true;
// }
// console.log(isPrime(7));

// // OR with Math.sqrt(num)
// function isPrime(num){
//     if(num < 2)return false;
//     for(let i = 2; i <= Math.sqrt(num); i++){
//         if(num % i === 0){
//             return false;
//         }
//     }
//     return true;
// }
// console.log(isPrime(7));
// console.log(isPrime(10));


// // 05: Count words in string (function with return) (write a function countWords(sentence) that counts the number of words in a string.) (Example: countWords("I love JavaScript") -> 3)

// function countWords(sentence){
//     let words = sentence.trim().split(/\s+/); //split by spaces
//     return words.length;
// }
// console.log(countWords("I love JavaScript"));

// // Practice set 16: Functions (Intermediate Challenges)

// // 01: Palindrome checker (write a function isPalindrome(str) that checks if a string is a palindrome (reads the same forword and backword).) (Example: isPalindrome("madam")->true , isPalindrome("hello") -> false)

// function isPalindrome(str){
//     let reversed = str.split("").reverse().join("");
//     return str === reversed;
// }
// console.log(isPalindrome("madam"));
// console.log(isPalindrome("hello"));

// // 02: Find maximum in array (Write a function findMax(arr) that returns the maximum number in an array.) (Example: findMax([1, 5, 3, 9, 2])-> 9)

// function findMax(arr){
//     return Math.max(...arr);
// }
// let max = findMax([1, 5, 3, 9, 2]);
// console.log(max);

// // 03: Fibonacci Sequence (n terms) Write a function fibonacci(n) that returns the first n numbers in the Fibonacci sequence. (Example: fibonacci(5))

// function fibonacci(n){
//     let sequence = [0, 1];
//     for (let i = 2; i < n; i++){
//         sequence.push(sequence[i-1]+ sequence[i-2]);
//     }
//     return sequence.slice(0, n);
// }
// console.log(fibonacci(5));

// // 04: Title Case Converter (Write a fuunction toTitleCase(sentence) that converts every words first letter to uppercase.) (Example: toTitleCase("i love javascript") -> I Love JavaScript)

// function toTitleCase(sentence){
//     return sentence
//     .split(" ")
//     .map(word=>word.charAt(0).toUpperCase()+word.slice(1))
//     .join(" ");
// }
// console.log(toTitleCase("i love javascript"));

// // 05: Sum of Digits (write a function sumOfDigits(num) that returns the sum of digits of a number.) (Example: sumOfDigits(1234) -> 10)

// function sumOfDigits(num){
//     let sum = 0;
//     for(let digit of num.toString()){
//         sum += Number(digit);
//     }
//     return sum;
// }
// console.log(sumOfDigits(1234));

// // Practice set 17: function(mix of logic + loops)

// // 01: Factorial (using recursion) Write a function factorial(n) that returns the factorial of n using recursion. example: factorial(5) -> 120

// function factorial(n){
//     if(n === 0 || n === 1) return 1;
//     return n * factorial(n-1);
// }
// console.log(factorial(5));

// // 02: Reverse Number. Write a function reverseNumber(num) that reverses a given number. Example: reverseNumber(12345) -> 54321

// function reverseNumber(num){
//     return Number(num.toString().split("").reverse().join(""));
// }
// console.log(reverseNumber(12345));

// // 03: Count occurrences. Write a function countOccurences(arr, target) that counts how many times a value appears in an array. Example: countOccurences([1,2,3,2,4,2],2)

// function countOccurrences(arr, target){
//     let count = 0;
//     for(let num of arr){
//         if(num === target) count++;
//     }
//     return count;
// }
// console.log(countOccurrences([1,2,3,2,4,2],2));

// // 04: Armstrong Number checker. write a function isArmstrong(num) that checks if a number is an armstrong number. Example: 153 -> true (1^3+5^3+3^3 = 153);

// function isArmstrong(num){
//     let digits = num.toString().split("");
//     let power = digits.length;
//     let sum = digits.reduce((acc, d) => acc + Number(d) ** power, 0);
//     return sum === num;
// }
// console.log(isArmstrong(153));
// console.log(isArmstrong(123));

// // 05: Longest word in sentence. write a function longestWord(sentence) that returns the longest word in a sentence. Example: "I love programming" -> "programming"

// function longestWord(sentence){
//     let words = sentence.split(" ");
//     let longest = "";
//     for(let word of words){
//         if(word.length > longest.length){
//             longest = word;
//         }
//     }
//     return longest;
// }
// console.log(longestWord("I love Programming"));

// // Practice set 18: Function

// // 01: Remove Duplicates from Array. Write a function removeDuplicates(arr) that removes duplicate values from an array. (Example: ([1,2,2,3,4,4,5]) -> [1,2,3,4,5])

// function removeDuplicates(arr){
//     let unique = [];
//     for(let a of arr){
//         if(!unique.includes(a)){
//             unique.push(a);
//         }
//     }
//     return unique;
// }
// console.log(removeDuplicates([1,2,2,3,4,4,5]));

// // 02: Find Second Largest Number. write a function secondLargest(arr) that returns the second largest number in an array. Example: secondLargest([10,20,4,45,99] -> 45)

// function secondLargest(arr){
//     let unique = [...new Set (arr)]; //remove duplicate
//     unique.sort((a, b) => b - a); // sort in descending
//     return unique[1];
// }
// console.log(secondLargest([10,20,4,45,99]));

// // 03: Anagram Checker. Write a function isAnagram(str1, str2) that checks if two strings are anagrams. (Anagram = same letters, different order) (Example: isAnagram("listen", "Silent") -> true) isAnagram("hello", "World") -> false)

// function isAnagram (str1, str2){
//     let s1 = str1.toLowerCase().split("").sort().join("");
//     let s2 = str2.toLowerCase().split("").sort().join("");
//     return s1 === s2;
// }
// console.log(isAnagram("listen", "silent"));
// console.log(isAnagram("hello", "world"));

// // 04: Find the missing number. Write a function findMissing(arr) where arr contains numbers from 1 to n but one number is missing. Return the missing number. Example: findMissing([1,2,4,5]) -> 3.

// function findMissing(arr){
//     let n = arr.length + 1; // since one number is missing
//     let expectedSum = (n * (n + 1)) / 2;
//     let actualSum = arr.reduce((sum, num) => sum + num, 0);
//     return expectedSum - actualSum;
// }
// console.log(findMissing([1,2,4,5]));

// // 05: Capitalize Vowels. Write a function capitalizeVowels(str) that converts all vowels (a, e, i, o, u) in a string to uppercase. Example: capitalizeVowels("javascript is fun") -> "jAvAscrIpt Is fUn"

// function capitalizeVowels(str){
//     let vowels = "aeiou";
//     let result = "";
//     for(let char of str){
//         if(vowels.includes(char)){
//             result += char.toUpperCase();
//         }else{
//             result += char;
//         }
//     }
//     return result;
// }
// // console.log(capitalizeVowels("javascript is fun"));

// // Practice set 19: function (intermediate)

// // 01: Count Consonants. Write a function countConsonants(str) that counts the number of consonants in a string. Example: countConsonants("JavaScript") -> 7

// function countConsonants(str){
//     let vowels = "aeiou";
//     let count = 0;
//     for(let char of str.toLowerCase()){
//         if(char >= 'a' && char <= 'z' && ! vowels.includes(char)){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countConsonants("consonents"));

// // 02: Find Intersection of Arrays. write a function arrayIntersection(arr1, arr2) that returns the common elements between two array. Example: arrayIntersection([1,2,3,4], [3,4,5,6]) -> [3, 4]

// function arrayIntersection(arr1, arr2){
//     let set1 = new Set(arr1);
//     let result = [];
//     for(let item of arr2){
//         if(set1.has(item)){
//             result.push(item); // add to result
//             set1.delete(item); //prevents adding duplicates from arr2 if the question asks for unique elements in the result 
//         }
//     }
//     return result;
// }
// let intersection = arrayIntersection([1,2,3,4], [3,4,5,6]);
// console.log(intersection);

// // 03: check armstrong number. write a function isArmstrong(num) that checks whether a number is an ArmStrong number. (Example: isArmstrong(153) -> true (since 1^3 + 5^3 + 3^3) = 153)

// function isArmstrong(num){
//     let digits = num.toString().split("");
//     let power = digits.length;
//     let sum = digits.reduce((acc, d) => acc + Number(d) ** power, 0);
//     return sum === num;
// }
// console.log(isArmstrong(153));

// // 04: Longest Word in sentence. write a function longestWord(sentence) that returns the longest word ina sentence. Example: longestWord("I love Programming in JavaScript")

// function longestWord(sentence){
//     let words = sentence.split(" ");
//     let longest = "";
//     for(let word of words){
//         if(words.length > longest.length){
//             longest = word;
//         }
//     }
//     return longest;
// }
// console.log(longestWord("I love Programming in JavaScript"));

// // 05: Array Sum using reduce. write a function sumArray(arr) that returns the sum of all numbers in an array using.reduce(). Example: sumArray([10, 20, 30]) -> 60

// function sumArray(arr){
//     return arr.reduce((acc, num) => acc + num, 0);
// }
// console.log(sumArray([10,20,30]));

// // Or using Arrow function (one-liner)

// const sumarray = arr => arr.reduce((a, b) => a + b, 0);
// console.log(sumarray([10,20,30]));

// // Practice set 20: Object function together

// // 01: Student info (write a function getStudentInfo(student) that takes on object like:{name: "sneha", age: 22, cource: Web development} and returns a string: "Sneha is 22 years old and strudies Web Development")

// function getStudentInfo(student){
//     return `${student.name} is ${student.age} years old and studies ${student.course}`;
// }
// console.log(getStudentInfo({name:"Sneha", age: 22, course: "Web Development"}));

// // 02: count properties. write a function counProperties(obj) that count how many keys are in an object. Example: countProperties({a:1, b:2, c:3}) -> 3

// function countProperties(obj){
//     return Object.keys(obj).length; //Object.keys() gives all keys in array
// }
// console.log(countProperties({a:1, b:2, c:3}));

// // 03: Object to array. write a function objectToArray(obj) that converts an object into an array of key-value piars. Example: objectToArray({a:1, b:2}) -> [["a",1],["b", 2]]

// function objectToArray(obj){
//     return Object.entries(obj); //entries() converts object -> [key, value]
// }
// console.log(objectToArray({a:1, b:2}));

// // 04: Merge objects. write a function mergeObjects(obj1, obj2) that merges two objects into one. Example: mergeObjects({a:1, b:2}, {b:3, c:4}) -> {a:1, b:3, c:4}

// function mergeObjects(obj1, obj2){
//     return{...obj1, ...obj2}; //spread operator merges objects
// }
// console.log(mergeObjects({a:1, b:2}, {b:3, c:4}));

// // 05: check property. Write a function hasProperty(obj, key) that returns true if the objects contains the given key, otherwise false. Example: hasProperty({name:"Sneha", age:22}, "age") -> true hasProperty({name:"Sneha"}, "gender") -> false

// function hasProperty(obj, key){
//     return key in obj; // checks if object contains key
// }
// console.log(hasProperty({name:"Sneha", age:22}, "age"));
// console.log(hasProperty({name:"Sneha"}, "gender"));

// // Praactice set 21: Objects + Functions

// // 01: Find keys with specific value.Write a function findKeys(obj, value) that returns all keys in an object that have the given value.

// function findKeys(obj, value){
//     let result = [];
//     for(let key in obj){
//         if(obj[key] === value){
//             result.push(key);
//         }
//     }
//     return result;
// }
// console.log(findKeys({a:1, b:2, c:1, d:3},1));

// // 02: Swap Keys and values. Write a function swapObject(obj) that swaps the keys and values in an object.

// function swapObject(obj){
//     let swapped = {};
//     for(let key in obj){
//         swapped[obj[key]] = key;
//     }
//     return swapped;
// }
// console.log(swapObject({a:1, b:2, c:3}));

// // 03: Find Max value in object. write a function maxValue(obj) that finds the key with the highest value.

// function maxValue(obj){
//     let maxKey = null;
//     let maxVal = -Infinity;

//     for(let key in obj){
//         if(obj[key] > maxVal){
//             maxVal = obj[key];
//             maxKey = key;
//         }
//     }
//     return{key: maxKey, value:maxVal};
// }
// console.log(maxValue({apple:10, banana: 25, mango: 18}));

// // 04: Remove property from object. write a function removeProperty(obj.key) that removes a property from the object.

// function removeProperty(obj, key){
//     delete obj[key];
//     return obj;
// }
// console.log(removeProperty({a:1, b:2, c:3}, "b"));

// // 05: Nested Object Value Access. write a function getNestedValue(obj, key1, key2) that returns the value of a nested object safely.

// function getNestedValue(obj, key1, key2){
//     if(obj[key1] && obj[key1][key2]){
//         return obj[key1][key2];
//     }
//     return undefined;
// }
// let data = {
//     person:{
//         name: "Sneha",
//         age: 22
//     }
// };
// console.log(getNestedValue(data, "person", "name"));
// console.log(getNestedValue(data, "person", "city"));

// // Practice set 22: JavaScript Object Methods

// // 01: Create a function that takes an object{name, marks} and returns a string like "ravi scored 85 marks".

// function object(obj){
//     return `${obj.name} scored ${obj.marks} marks`;
// }
// console.log(object({name: "Ravi", marks: 85}));

// // 02: Write a function that accepts an object with {length, width} and returns the area of a rectangular.

// function areaOfRectangular(area){
//     return area.length * area.width;
// }
// console.log(areaOfRectangular({length: 2, width: 4}));

// // 03: Make a function that takes an array of student objects and returns the name of the student with the higest marks.

// function higestMarks(student){
//     let key = null;
//     let marks = -Infinity;
//     for(let name in student){
//         if(student[name] > marks){
//             marks = student[name];
//             key = name;
//         }
//     }
//     return `${key} scored ${marks} marks`;
// }
// console.log(higestMarks({sneha: 90, priya: 45, sahiba: 50}));

// // 04: Add a method inside an object (example: student.getDetails()) that returns "Name: Sneha , Age: 21"

// let student = {
//     name: "sneha",
//     age: 21,
//     getDetails: function(){
//         return `Name: ${this.name}, Age: ${this.age}`;
//     }
// };
// console.log(student.getDetails());

// // 05: Create a calculator object with methods: add, student, multiply, divide.

// let calculator = {
//     add: function(a, b){return a + b;},
//     subtract: function(a, b){return a - b;},
//     multiply: function(a, b){return a * b;},
//     divide: function(a, b){
//         if(b === 0) return "Cannot divide by zero!";
//         return a / b;
//     }
// };
// console.log(calculator.add(5, 3));
// console.log(calculator.subtract(5, 3));
// console.log(calculator.multiply(5, 3));
// console.log(calculator.divide(20, 5));

// // Practice set 23: Object + Function together

// // 01: Write a function that takes an object of prices (example: {apple: 50, banana: 20, mango: 60}) and returns the sum of all prices.

// function sumPrices(obj){
//     let sum = 0;
//     for(let key in obj){
//         sum += obj[key]; //add each value
//     }
//     return sum;
// }
// console.log(sumPrices({apple:50, banan:20, mango:60}));

// // 02: Create a function that takes an array of objects like: [{name:"sneha", age: 21},{name:"priya", age: 19},{name:"sahiba", age:25}] and returns the name of the oldest person.

// function oldestPerson(arr){
//     let oldest = arr[0]; //assume first is oldest
//     for(let person in arr){
//         if(person.age > oldest.age){
//             oldest = person;
//         }
//     }
//     return oldest.name;
// }
// console.log(oldestPerson([
//     {name: "sneha", age: 21}, 
//     {name: "priya", age: 25}, 
//     {name: "sahiba", age: 24}
// ]));

// // 03: Write a funtion that checks if a given object is empty (no keys inside). example: {}->true , {a:1}->false.

// function isEmpty(obj){
//     return Object.keys(obj).length === 0;
// }
// console.log(isEmpty({}));
// console.log(isEmpty({a:4}));

// // 04: Create a shopping cart object with methods: addItems(name, price) removeItem(name) getTotal()->returns total price (Example: cart.addItem("Apple", 50); cart.addItem("Mango",30); cart.getTotal();).

// let cart = {
//     items: [],
//     addItem: function(name, price){
//         this.items.push({name, price});
//     },
//     removeItem: function(name){
//         this.items = this.items.filter(item => item.name !== name);
//     },
//     getTotal: function(){
//         return this.items.reduce((sum, item) => sum + item.price, 0);
//     }
// };
// cart.addItem("Apple", 50);
// cart.addItem("Mango", 30);
// cart.removeItem("Apple");
// console.log(cart.getTotal());

// // 05: Make a function that accepts an object of students with marks (like {ravi: 85, priya: 92, sahiba: 77}) and returns a new object of students who scored above 80.

// function above80(students){
//     let result = {};
//     for(let key in students){
//         if(students[key] > 80){
//             result[key] = students[key];
//         }
//     }
//     return result;
// }
// console.log(above80({ravi:85, priya:92, sahiba:77}));





// // Practice set(Function + Objects -- Beginner level)
// // 01. Write a function createCar(brand, model, year) that returns an object with these properties and a method getDetails() which prints something like: "Car: Toyota Corolla (2020)".

// function createCar(brand, model, year){
//     return{
//         brand: brand,
//         model: model,
//         year: year,
//         getDetails: function(){
//             console.log(`Car: ${this.brand} ${this.model} (${this.year})`);
//         }
//     };
// }
// let car1 = createCar("Toyota", "corolla", 2020);
// car1.getDetails();

// // 02. Write a function getHighestMarks(students) that takes an array of student objects like: [{name: :"Sneha", marks: 85}, {name: "Priya", marks: 92}, {name: "Sahiba", maarks: 77}] and returns the name of the student with the highest marks.

// function getHighestMarks(students){
//     let topper = students[0]; // starts with first student
//     for(let student of students) {
//         if(student.marks > topper.marks){
//             topper = student;
//         }
//     }
//     return topper.name;
// }
// let students = [
//     {name: "sneha", marks: 85},
//     {name: "priya", marks: 92},
//     {name: "sahiba", marks: 77}
// ]
// console.log(getHighestMarks(students));



// // Practice set 2 (Function + 0bjects -- Intermediate)
// // 01. Book object Creator. Write a function createBook(title, author, year) that returns an object with these properties and a method getSummary() that returns: "Book: <title> by <author> (<year>)".

// function createBook(title, author, year){
//     return{
//         title: title,
//         author: author,
//         year: year,
//         getSummary: function(){
//             return `Book: ${this.title} by ${this.author} (${this.year})`;
//         }
//     };
// }
// let Book = createBook("JavaScript Basics", "Sneha", 2025);
// console.log(Book.getSummary());

// // 02. Average Marks. Write a function getAverageMarks(students) that takes an array of objects like:[{name: "Sneha", marks: 90}, {name: "priya", marks: 80}, {name: "sahiba", marks: 70}]

// function getAverageMarks(students){
//     let average = 0;
//     for(let student of students){
//         average += student.marks;
//     }
//     return average/ students.length;
// }
// let students = [
//     {name: "sneha", marks: 90},
//     {name: "priya", marks: 80},
//     {name: "sahiba", marks: 70}
// ];
// console.log(getAverageMarks(students));

// // 03: Update Age. Write a function updateAge(person, newAge) that updates the age property of a person object. (let person = {name: "sneha", age: 21}; updateAge(person, 22); consoel.log(person.age);

// function updateAge(person, newAge){
//     person.age = newAge;
// }
// let person = {name: "Sneha", age: 21};
// updateAge(person, 22);
// console.log(person.age);

// // 04. Shopping cart total. Write a function getCartTotal(cart) that takes an array of objects like [{item: "Apple", price: 50}, {item: "Mango", price: 30}, {item: "Banana", price: 20}] and returns the total price.

// function getCartTotal(cart){
//     let total = 0;
//     for(let item of cart){
//         total += item.price;
//     }
//     return total;
// }
// let cart = [
//     {item: "Apple", price: 50},
//     {item: "Mango", price: 30},
//     {item: "Banana", price: 20}
// ];
// console.log(getCartTotal(cart));

// // 05. Employee Bonus .Write a function giveBonus(employees, bonusAmount) that takes an array of employees: [{name: "Ravi", salary: 30000}, {name: "Priya", salary: 25000}] and adds bonusAmount to each salary. return the updated array.

// function giveBonus(employees, bonusAmount){
//     for(let emp of employees){
//         emp.salary += bonusAmount;
//     }
//     return employees;
// }
// let employees = [
//     {name: "Ravi", salary: 30000},
//     {name: "Priya", salary: 25000}
// ];
// console.log(giveBonus(employees, 5000));

// // Bonus Challenge. Write a function mergeObjects(obj1, obj2) that merges two objects into one. mergeObjects({a: 1, b: 2}, {c: 3, d: 4}) 

// function mergeObjects(obj1, obj2){
//     return {...obj1, ...obj2};  //spread operator
// }
// console.log(mergeObjects({a:1, b:2}, {c:3, d:4}));


// // Practice Set 3 (Function + Objects)
// // 01. Student Report Card. Write a function createStudent(name, marks) that returns an object with properties name, marks, and a method getGrade(): if marks >= 90 -> Grade "A"  if marks >= 75 -> Grade "B"  if marks >= 50 -> Grade "C"  Else -> Grade "F"

// function createStudent(name, marks){
//     return {
//         name: name,
//         marks: marks,
//         getGrade: function(){
//             if(marks >= 90) return "A";
//             else if(marks >= 75) return "B";
//             else if(marks >= 50) return "C";
//             else return "F";
//         }
//     };
// }
// let s1 = createStudent("Sneha", 85);
// console.log(s1.name, "Grade:", s1.getGrade());

// // 02: Library System. Create a function createLibrary() that returns an object with:  books(an array, initially empty  method addBooks(title, author)  method listBooks() that prints all book titles.)

// function createLibrary(){
//     return{
//         books:[],
//         addBook: function (title, author){
//             this.books.push({title, author});
//         },
//         listBooks: function(){
//             this.books.forEach(book => {
//                 console.log(`${book.title} by ${book.author}`);
//             });
//         }
//     };
// }
// let library = createLibrary();
// library.addBook("JavaScript Basics", "John Doe");
// library.addBook("Python 101", "Jane Doe");
// library.listBooks();

// // 03. Bank Account. Write a function createAccount(holder, balance) that returns an object with:  Properties: holder, balence  methods:  deposit(amount) (adds to balance)  withdraw(amount) (subtracts if enough balance)  getBalance() (shows current balance)

// function createAccount(holder, balance){
//     return{
//         holder: holder,
//         balance: balance,
//         deposit: function (amount) {
//             this.balance += amount;
//         },
//         withdraw: function(amount){
//             if(amount <= this.balance){
//                 this.balance -= amount;
//             }else{
//                 console.log("Insufficient Balance");
//             }
//         },
//         getBalance: function(){
//             return this.balance;
//         }
//     };
// }
// let acc = createAccount("Sneha", 1000);
// acc.deposit(500);
// acc.withdraw(200);
// console.log("Balance:", acc.getBalance());

// // 04: Filter passsing students. write a function getpassingsStudents(students) that takes an array of objects (each with {name, marks} and returns only those students who scored >= 50).

// function getPassingStudents(students){
//     return students.filter(student => student.marks >= 50);
// }
// let students = [
//     {name: "Sneha", marks: 85},
//     {name: "Priya", marks: 40},
//     {name: "Sahiba", marks: 70}
// ];
// console.log(getPassingStudents(students));

// // 05. Inventory Manager. Write a function createInventry() that returns an object with:  item(array of (name, quantity) method addItem(name, qty) method removeItem(name) method listItem()).

// function createInventry(){
//     return{
//         items: [],
//         addItem: function (name, qty){
//             this.items.push({name, qty});
//         },
//         removeItem: function (name){
//             this.items = this.items.filter(item =>item.name !== name);
//         },
//         listItems: function(){
//             this.items.forEach(item => {
//                 console.log(`${item.name}: ${item.qty}`);
//             });
//         }
//     };
// }
// let store = createInventry();
// store.addItem("Apples", 10);
// store.addItem("Mangoes", 5);
// store.listItems();
// store.removeItem("Apple");
// store.listItems();

// // Bonus Challenge: Nested Objects. Write a function createCompany (name) that returns an object with: companyName: name  employees:[]   method addEmployee(empName, salary)  method listEmployees()

// function createCompany(name){
//     return{
//         companyNAme: name,
//         employees:[],
//         addEmployee: function (empName, salary){
//             this.employees.push({empName, salary});
//         },
//         listEmployees: function(){
//             this.employees.forEach(emp => {
//                 console.log(`${emp.empName} earns ${emp.Salary}`);
//             });
//         }
//     };
// }
// let company = createCompany("TechCorp");
// company.addEmployee("Sneha", 50000);
// company.addEmployee("Priya", 45000);
// company.listEmployees();



// // Practice set 04: Functions + Objects - Real Project
// // 01. Todo App. Create a createTodoApp() function that returns an object with methods: addTask(task) -> adds a task.  removeTask(task) -> removes a task. listTasks() -> shows all tasks.

// function createTodoApp() {
//     return {
//         tasks: [], //empty array to store tasks

//         addTask(task) {
//             this.tasks.push(task); // push adds task to array
//             console.log(`Task Added: ${task}`);
//         },
//         removeTask(task) {
//             this.tasks = this.tasks.filter(t => t !== task);
//             console.log(`Task removed: ${task}`);
//         },
//         listTasks() {
//             console.log("Your Tasks:");
//             this.tasks.forEach((task, i) => console.log(`${i + 1}. ${task}`));
//         }
//     };
// }
// // Usage
// let myTodo = createTodoApp();
// myTodo.addTask("Learn JavaScript");
// myTodo.addTask("Build a project");
// myTodo.listTasks();
// myTodo.removeTask("Learn JavaScript");
// myTodo.listTasks();

// // 02. Shopping Cart. Create a createCart() function that manages products: addProduct(name, price, qty) -> adds a product. removeProduct(name) -> removes a product. getTotal() -> returns total bill.

// function createCart() {
//     return {
//         items: [],

//         addItem(name, price) {
//             this.items.push({ name, price });
//             console.log(`Added: ${name} - ${price}`);
//         },
//         removeItem(name) {
//             this.items = this.items.filter(i => i.name !== name);
//             console.log(`Removed: ${name}`);
//         },
//         getTotal() {
//             let total = this.items.reduce((sum, i) => sum + i.price, 0);
//             console.log(`Total = ${total}`);
//             return total;
//         },
//         listItems() {
//             console.log("Cart Items:");
//             this.items.forEach((i, idx) => console.log(`${idx + 1}. ${i.name} - ${i.price}`));
//         }
//     };
// }

// // Usage
// let myCart = createCart();
// myCart.addItem("Apple", 50);
// myCart.addItem("Mango", 30);
// myCart.listItems();
// myCart.getTotal();
// myCart.removeItem("Mango");
// myCart.listItems();

// // 03. Student Management. Create a createClassroom() function that manages students: addStudent(name, marks) -> adds student. getTopper() -> returns student with highest marks. listStudents() -> prints all students.

// function createStudentManager() {
//     return {
//         students: [],

//         addStudent(name, marks) {
//             this.students.push({ name, marks });
//             console.log(`Added ${name} with ${marks} marks`);
//         },

//         listStudents() {
//             console.log("Students:");
//             this.students.forEach((s, i) => console.log(`${i + 1}. ${s.name} - ${s.marks}`));
//         },

//         getTopper() {
//             let top = this.students.reduce((a, b) => a.marks > b.marks ? a : b);
//             console.log(`Topper: ${top.name} (${top.marks})`);
//         }
//     };
// }
// // Usage
// let manager = createStudentManager();
// manager.addStudent("Sneha", 85);
// manager.addStudent("Priya", 92);
// manager.listStudents();
// manager.getTopper();


// // 04. Banking System. Create a createBank() function with accounts: createAccount(name, balance) -> opens account. deposit(name, amount) -> adds money. withdraw(name, amount) -> removes money if possible. getBalance(name) -> shows balance of that account.

// function createBank() {
//     return {
//         accounts: {},

//         createAccount(name, balance = 0) {
//             this.accounts[name] = balance;
//             console.log(`Account created for ${name} with ${balance}`);
//         },

//         deposit(name, amount) {
//             this.accounts[name] += amount;
//             console.log(`${name} deposited ${amount}`);
//         },

//         wihtdraw(name, amount) {
//             if (this.accounts[name] >= amount) {
//                 this.accounts[name] -= amount;
//                 console.log(`${name} withdrew ${amount}`);
//             } else {
//                 console.log("Not enough balance!");
//             }
//         },

//         checkBalance(name) {
//             console.log(`${name}'s Balance = ${this.accounts[name]}`);
//         }
//     };
// }
// // Usage
// let bank = createBank();
// bank.createAccount("Sneha", 1000);
// bank.deposit("Sneha", 500);
// bank.wihtdraw("Sneha", 200);
// bank.checkBalance("Sneha");

// // 05. Movie Booking. Create a createCinema() function with movies: addMovie(title, seats) -> add movie with seat count. bookTicket(title, seat) -> books seats if available. listMovies() -> prints movies and remaining seats.

// function createCinema() {
//     return {
//         movies: [],

//         addMovies(title, seats) {
//             this.movies.push({ title, seats });
//             console.log(`Added "${title}" with ${seats} seats`);
//         },

//         bookSeat(title, qty = 1) {
//             let movie = this.movies.find(m => m.title === title);
//             if (movie && movie.seats >= qty) {
//                 movie.seats -= qty;
//                 console.log(`Booked ${qty} seat(s) for ${title}`);
//             } else {
//                 console.log("Not enough seats!");
//             }
//         },

//         listMovies() {
//             console.log("Movies:");
//             this.movies.forEach(m => console.log(`${m.title}- ${m.seats} seats left`));
//         }
//     };
// }
// // Usage
// let cinema = createCinema();
// cinema.addMovies("Avengers", 100);
// cinema.bookSeat("Avengers", 3);
// cinema.listMovies();

// // Bonus: Exam System. Create a createExam() function with: addQuestion(question, answer) -> adds question. takeExam(answers) -> checks answers & gives score.

// function createExamSystemApp() {
//     const questions = [];

//     return {
//         addQuestion(question, answer) {
//             if (!question) { console.log("Invalid question."); return; }
//             questions.push({ question, answer: answer.toString().trim().toLowerCase() });
//             console.log("Question Added.");
//         },

//         // answersArray must be in same order as questions
//         takeExam(answersArray) {
//             if (!Array.isArray(answersArray)) { console.log("Provide answers in an array."); return null; }
//             let correct = 0;
//             const details = questions.map((q, i) => {
//                 const your = (answersArray[i] == null) ? "" : answersArray[i].toString().trim().toLowerCase();
//                 const isCorrect = your === q.answer;
//                 if (isCorrect) correct++;
//                 return { question: q.question, correctAnswer: q.answer, yourAnswer: your, isCorrect };
//             });
//             const result = {
//                 correct,
//                 total: questions.length,
//                 percentage: questions.length ? (correct / questions.length) * 100 : 0,
//                 details
//             };
//             console.log(`Result: ${correct} / ${questions.length} (${result.percentage} %)`);
//             return result;
//         }
//     };
// }
// // Usage
// const exam = createExamSystemApp();
// exam.addQuestion("2+2?", "6");
// exam.addQuestion("Capital of India?", "New Delhi");
// const res = exam.takeExam(["4", "new delhi"]);
// console.log(res);



