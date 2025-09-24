// //Quick examples:
// //for loop:

// for (let i = 1; i <= 5; i++){
//     console.log("count:", i);
// }

// //while loop:
// let i = 1;
// while (i <= 5){
//    console.log("while count:", i);
//    i++;
// }

// // for...of loop (for arrays);

// let colors = ["red", "green", "blue"];
// for (let color of colors){
//     console.log("color:", color);
// }

// // Practice set 01: Loop Basics

// //Count from 1 to 10 using a for loop:
// for (let i = 1; i <= 10; i++){
//     console.log("count:",i);
// }

// //Print even numbers from 2 to 20 using a while loop:
// let n = 2;
// while(n <= 20){
//     console.log("Even number:", n);
//     n+=2;
// }

// //loop through this array and print each fruit:
// let fruits = ["apple", "banana", "cherry"];
// for (let fruit of fruits){
//     console.log("fruit:", fruit);
// }

// //Sum numbers from 1 to 5 using a for loop:
// let sum = 0;
// for(let a = 1; a <=5; a++){
//     sum += a;
// }
//     console.log("sum :", sum);

// //Bonus: Loop through a string "hello" and print each character using a for..of loop

// let word = "hello";
// for (let letter of word){
//     console.log(letter);
// }


// // Practice set 02:

// //01: Countdown

// for (let c = 10; c >= 1; c--) {
//     console.log(c);
// }

// // 02: Multiply Table

// for (let m = 1; m < 10; m++) {
//     console.log(`5 * ${m} =${5 * m}`);
// }

// //03: Sum of even numbers (1 to 20)

// let sum = 2;
// while (sum <= 20) {
//     console.log(sum);
//     sum += 2;
// }

// let i = 2;
// let total = 0;
// while (i <= 20) {
//     total += i;
//     i += 2;
// }
// console.log("sum of evens:", total);

// //04: Reverse a string

// let msg = "javascript";
// for (let i = msg.length - 1; i >= 0; i--) {
//     console.log(msg[i]);
// }

// //05: Loop through an object

// let book = { title: "The Alchmist", author: "Paulo Coelho", year: 1988 }

// for (let books in book) {
//     console.log(`${books}: ${book[books]}`);
// }

// //Bonus Task: FizzBuzz

// for (let n = 1; n <= 20; n++) {

//     if (n % 3 === 0 && n % 5 === 0) {
//         console.log("fizzbuzz");
//     } else if (n % 3 === 0) {
//         console.log("fizz");
//     } else if (n % 5 === 0) {
//         console.log("buzz");
//     } else {
//         console.log(n);
//     }
// }




// // Practice set 03: 

// // 01: Print multiples of 3 from 3 to 30

// for (let i = 3; i <=30; i+= 3){
//     console.log(i)
// }

// //02: Loop from 10 down to 1 (reverse countdown)

// for (let a = 10; a > 0; a--){
//     console.log(a);
// }

// //03: Loop through this array of names and print: "Hello,[name]!"

// let names = ["ali", "sara", "jhon", "zoya"];

// for(const name of names){
//     console.log("hello", name);
// }

// //04: Calculate the sum of numbers from 1 to 100 using a while loop

// let number = 1;
// let sum = 0;
// while(number <= 100){
//     sum += number;
//     number++;
// }
// console.log("sum:",sum);

// //05: Loop through this object and print key + value

// let laptop = {
//     brand: "Hp",
//     RAM: "16GB",
//     storage: "512GB"
// };

// for( let key in laptop){
//     console.log(`${key}: ${laptop[key]}`);
// }

// //Bonus challenge: Count vowels in a word

// let word = "javascript";
// let vowels = "aeiou";
// let count = 0;

// for(let letter of word){
//     if (vowels.includes(letter)){
//         count++;
//     }
// }
// console.log("Number of vowels:", count);


// //Practice set 04

// //01: Print odd numbers from 1 to 15

// for(let odd = 1; odd <=15; odd+= 2){
//     console.log(odd);
// }

// //02: Countdown from 20 to 0, stepping down by 2

// for(let i = 20; i >= 2; i-=2){
//     console.log(i);
// }

// //03: Print square of numbers 1 to 10

// for(a = 1; a <= 10; a++){
//     console.log(`${a}*${a}= ${a*a}`);
// }

// //04: Loop through an array of cities and print each in uppercase

// let city= ["delhi", "mumbai", "pune", "kolkata"];

// for(let cities of city){
//     let upper = cities.toUpperCase();
//     console.log(upper);
// }

// //05: Use a while loop to print numbers from 50 to 60

// let n = 50
// while (n <= 60){
//     console.log(n);
//     n++;
// }

// //Bonus: Count characters in a string (excluding spaces)
// //This was count the space 2:
// let sentence = "i love javascript";
// let count = 0;
// for(letter of sentence){
//     count++;
// }
// console.log("Number of sentence:",count);

// //This was not count the space
// let sentences = "i love javascript";
// let Count = 0;

// for (let letter of sentences){
//     if (letter !== ""){
//         Count++;
//     }
// }
// console.log("Number of characters (excluding space):", Count);



// // Practice set 05: Mixed loops + conditions
// //01: Print number 1-30 with lable (even/odd)

// for(i = 0; i <= 30; i++){
//     if(i %2===0){
//         console.log(i ,"even");
//     }else{
//         console.log(i,"odd");
//     };
// };

// //02: Print number divisible by 4(1-50)

// for(a = 4; a <= 50; a+=4){
//     console.log(a);
// }

// //03: Count vowels in a sentence

// let sentence = "Loop make logic fun!";
// let vowels = "aeiou";
// let count = 0;

// for(let char of sentence.toLowerCase()){
//     if (vowels.includes(char)){
//         count++;
//     }
// }
// console.log(count);

// //04: Print names starting with a capital letters only

// let people = ["alice", "bob", "alex", "anna"];
// for(let name of people){
//     if (name.startsWith("A")){
//         console.log(name);
//     }
// }

// //05: Multiplication table generator

// let table = 7;

// for(let table=7; table <=70; table+=7){
//     console.log(table);
// }

// //Bonus challenge: word reverser (without build-in . reverse() method)

// let word = "loopmaster";
// let reversed = "";
// for(let b= word.length-1; b>= 0; b--){
//     reversed += word[b];
// }
// console.log(reversed);

// Loop Practice set 07

// // 01: Print all numbers from 1 to 50 that are divisible by both 3 and 5 (Expected output: 15, 30, 45)

// for (let i=1; i<=50; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         console.log(i);
//     }
// }

// //02: Print each character of the word "development" but skip vowels (Hint: Use continue and check if the character is a vowel)

// let words = "development";
// let vowel = "aeiou";

// for (let char of words){
//     if (vowel.includes(char)){
//         continue;
//     }

//     console.log(char);
// }

// //03: create an array of 5 numbers and print the square of each number using a loop

// let nums = [2,4,6,8,10];

// for (let n of nums){
//     console.log(`${n} squared = ${n*n}`);
// }

// //04: Use a while loop to print numbers from 100 down to 90

// let a = 100
// while(a>=90){
//     console.log(a);
//     a--;
// }

// //05: Create a loop that prints this pattern:
// // *
// // **
// // ***
// // ****
// // *****

// let pattern = 5;
// for(let i = 1; i <= pattern; i++){
//     let stars = "";
//     for (let j = 1; j <= i; j++){
//         stars += "*";
//     }
//     console.log(stars);
// }

// //Bonus Challenge: Find the largest number in an array

// let numbers = [45,22,89,5,91,33];
// let largest = numbers[0];

// for (let num of numbers){
//     if(num > largest){
//         largest = num;
//     }
// }
// console.log("Largest number is:", largest);

// //Practice set 07 

// // 01: Print numbers between 1 to 100 that are divisible by 7 but NOT by 5

// for(i = 1; i<=100; i++){
//     if(i %7===0 &&  i %5 !== 0){
//         console.log(i);
//     }
// }

// //02: Reverse an array manually(without .rreverse())

// let fruits = ["apple", "banana", "cherry", "date"];
// for (let a = fruits.length - 1; a>=0; a--){
//     console.log(fruits[a]);
// }

// //03: Count how many vowels are in a given string

// let quote = "Loops are powerfull";
// let vowels = "aeiou";
// let count = 0;
// for(let char of quote){
//     if(vowels.includes(char))
//         count++;
// }
// console.log(count);

// //04: Print all the capital letters from a mixed-case string

// let messy = "JaVaScRiPtIsAwEsoMe";
// for(let char of messy){
//     if(char === char.toUpperCase() && char !== char.toLowerCase()){
//         console.log(char);
//     }
// }

// //05: Sum of digits in a number

// let number = 54321;
// let sum = 0;
// let numStr = number.toString();

// for(let digit of numStr){
//     sum += Number(digit);
// }
// console.log("sum:",sum);

// // Bonus challenge : FizzBuzz++
// // for number 1 to 30:
// // - print "fizz" if divisible by 3
// // - "buzz" if divisible by 5
// // - "fizzbuzz" if divisible by both
// // - "boom" if divisible by 7
// // - otherwise print number

// for(i=1; i<=30; i++){
//     if(i%3===0){
//         console.log("fizz");
//     }
//     else if(i%5===0){
//         console.log("buzz");
//     }
//     else if(i%3===0 && i%5===0){
//         console.log("fizzbuzz");
//     }
//     else if(i%7===0){
//         console.log("boom");
//     }
//     else{
//         console.log(i);
//     }
// }

// //Practice set 08;

// // 01:Print numbers from 1 to 100 that are divisible by 3 or 5 but not both 

// for(let i = 1; i <= 100; i++){
//     if((i %3===0 || i %5===0 )&& !(i % 3 === 0 && i % 5===0)){
//         console.log(i);
//     }
// }

// //02:Reverse an array manually without using (.reverse())

// let nums = [10, 20, 30, 40,50];

// for(let a = nums.length -1; a >= 0;a--){
//     console.log(nums[a]);
// }

// //03:count consonants in a sentence

// let sentence = "Loops make logic fun!";
// let vowels = "aeiou";
// let count = 0;
// for(let char of sentence.toLowerCase()){
//     if(char>= 'a' && char <='z' && !vowels.includes(char)){
//         count++;
//     }
// }
// console.log("consonants count:", count);

// //04: From a given string, print only unique characters(no repeats)

// let word = "programming";
// for(let char of word){
//     if(word.indexOf(char) === word.lastIndexOf(char)){
//         console.log(char);
//     }
// }

// //05: Sum all digits of a number (e.g., 728 -> 7+2+8=17)

// let numb = 728;
// let sum = 0;
// let numStr = numb.toString();
// for(let digits of numStr){
//     sum += Number(digits);
// }
// console.log("sum",sum);

// //Bonus Challenge: Longest Word Finder

// let words = ["html", "javascript", "css", "react", "node"];
// let longest = "";

// for (let word of words){
//     if(word.length > longest.length){
//         longest = word;
//     }
// }
// console.log("Longest word:", longest);

// //Practice set 09:Loop Mastery

// //01: Sum of All Odd Numbers(1 to 50)
// let sum =0;
// for(let i = 1; i <= 50; i++){
//     if (i %2!==0 ){
//         sum += i;
//     }
// }
// console.log("Total sum of Odd numbers:", sum);

// //02:Print All Prime Numbers from 1 to 30: Use a loop to print only prime numbers between 1 to 30.(Hint:A number is prime if it has no divisors except 1 and itself)

// for(let num = 2; num <= 30; num++){
//     let isPrime = true;
//     for(let i = 2; i < num; i++){
//         if(num % i === 0){
//             isPrime = false;
//             break;
//         }
//     }
//     if(isPrime){
//         console.log(num);
//     }
// }

// //03:Reverse an Array Without .reverse():

// let colors = ["red", "green", "blue", "yellow"];
// for(let a = colors.length -1; a >= 0; a--){
//     console.log(colors[a]);
// }

// //04: Count Uppercase Letters in a string(Print how many characters are uppercase);

// let str = "WebDeVLOopMENT";
// let count = 0;
// for(let char of str){
//     if(char >= 'A' && char <= 'Z'){
//         count++;
//     }
// }
// console.log("Uppercase letters:", count);

// //05: Find the longest word in an array(Print the word with the maximum number of characters.)

// let tech = ["html", "css", "react", "javascript", "node"];
// let longest = "";

// for(let word of tech){
//     if(word.length > longest.length){
//         longest = word;
//     }
// }

// console.log("longest word:", longest);

// //Bonus Challenge: Character Frequency Counter(From the "Loopmaster", count and print how many times each character appears)

// let B = "Loopmaster";
// let freq = {};

// for(let char of B.toLowerCase()){
//     if(char === "") continue;
//     freq[char]=(freq[char] || 0) + 1;

// } 
// console.log("Character Frequencies:");
// for(let char in freq){
//     console.log(`${char}= ${freq[char]}`);
// }

// //Practice set 11: Loops + Logic Mastery;

// //01: Print numbers from 1 to 100 that are divisible by 3 or 5 but not both:

// for(let i = 1; i <= 100; i++){
//     if((i%3===0 || i%5===0) && i % 15 !== 0){
//         console.log(i);
//     }
// }
// // or using XOR- style logic:

// for(let i = 1; i <= 100; i++){
//     if((i%3===0) !==(i%5===0)){
//         console.log(i);
//     }
// }

// //02: Manually reverse an array without using(.reverse());

// let nums = [10,20,30,40,50];
// for(let a = nums.length -1; a >= 0; a--){
//     console.log(nums[a]);
// }

// //03:Count consonants in a sentence(1-Count how many consonants(non-vowel,excluding spaces/punctuation)there are.)(Hint - You can check if the charcter is a-z and not a vowel.)

// let sentence = "Loop make logic fun!";
// let vowels = "aeiou";
// let count = 0;
// for(let char of sentence.toLowerCase()){
//     if(char >= 'a' && char <= 'z' && !vowels.includes(char)){
//         count++;
//     }
// }
// console.log("Consonants:",count);

// //04: From a given string, print only unique charactes(no repeats);

// let word = "programming";
// for(let char of word){
//     if(word.indexOf(char) === word.lastIndexOf(char)){
//         console.log(char);
//     }
// }

// //05: Sum of digits of a number(Convert to string or use %10 math to split digits);

// let num = 728;
// let sum = 0; 
// for (let digit of num.toString()){
//     sum += Number(digit);
// }
// console.log("sum:", sum);

// //Or with Math:

// let numb = 728;
// let sumb = 0;
// while(numb > 0){
//     sumb += num % 10;
//     numb = Math.floor(numb / 10);
// }
// console.log("sum:", sum);

// // Bonus Challenge: Longest Word Finder(Print the word with the most characters.)

// let words = ["html", "javascript", "css", "react", "node"];
// let longestWord = "";

// for(let word of words){
//     if(word.length >longestWord.length){
//         longestWord = word;
//     }
// }
// console.log("LongestWord:", longestWord);

// // Practice set 12: Loop Challenge:

// // 01: Print number 1 to 100 that are divisible by 3 or 5 but not both

// for(let i = 1; i <= 100; i++){
//     if ((i % 3 === 0)!==(i % 5 === 0)){
//         console.log(i);
//     }
// }

// // 02: Reverse a number

// // let numb = 12345;
// // let revrsed = numb.toString().split("").revrsed().join("");
// // console.log("Revresed:", revrsed);

// // OR with MATH

// let number = 12345;
// let reversed = 0;
// while (number > 0){
//     reversed = reversed * 10 + number % 10;
//     number = Math.floor(number / 10);
// }
// console.log("Reversed:" ,reversed);

// // count uppercase and lowercase letters in a string (Print total of upercase and lowercase letters)

// let str = "JavaScript LoOps Are CoOl";
// let upper = 0, lower = 0;
// for(let char of str){
//     if(char >= 'a' && char <= 'z')upper++;
//     else if(char >= 'A' && char <= 'Z')lower++;
// }
// console.log("Uppercase letters:",upper);
// console.log("lowercase letters:", lower)

// //04: Print duplicate characters from a string (Only print that appare more than once.)

// let word = "programming";
// let printed = new Set();
// for(let char of word){
//     if(word.indexOf(char) !== word.lastIndexOf(char) && !printed.has(char)){
//         console.log(char);
//         printed.add(char);
//     }
// }

// // 05: Find the second laregst number in an array (avoid using build-in (sort()). Loop manually.)

// let nums = [10,45,32,67,89,67,21];
// let max = -Infinity;
// let second = -Infinity;
// for(let n of nums){
//     if(n > max){
//         second = max;
//         max = n;
//     }else if (n > second && n !== max){
//         second = n;
//     }
// }
// console.log("Second Largest Number:", second);

// // Bonus Challenge: Pangram Checker (A string is a pangram if it contain every letter of the alphabet at least once.)

// let sentence = "The quick brown fox jumps over the lazy dog";
// let alphabet = "abcdefghijklmnopqrstuvwxyz"
// let isPangram = true;

// for(let letter of alphabet){
//     if(!sentence.includes(letter)){
//         isPangram = false;
//         break;
//     }
// }
// console.log("Is Pangram?", isPangram);

// // Practice set 13: loop logic mastery

// // 01: Find numbers from 1 to 100 that are divisible by both 4 and 6 (Output only those numbers that ca be divided evenly by both)

// for(let i = 1; i <= 100; i++){
//     if((i %4 === 0)&&(i %6 === 0)){
//         console.log(i);
//     }
// }

// // 02: Manually reverse a string without using .reverse()

// let word = "developer";
// let reversed="";
// for(let i = word.length -1; i > 0; i--){
//     reversed += word[i];
// }console.log(reversed);

// //03: Count digits in a number (Convert to string or use math. Print the count).

// let num = 98234;

// // Way 01: Convert to string
// console.log(num.toString().length);
// // Way 02: Use math
// let count = 0;
// while(num > 0){
//     num = Math.floor(num / 10);
//     count++;
// }console.log(count);

// //04: loop through an array and print only elements with exactly 4 letters

// let animal = ["lion", "tiger", "dog", "cat", "wolf", "bear"];
// for(let word of animal){
//     if(word.length === 4){
//         console.log(word);
//     }
// }

// //05: Check if a string is a palindrome (A palindrome reads the same backword as forword.)

// let wrd = "level";
// let revrsed = "";
// for(let a = wrd.length - 1; a >= 0; a--){
//     revrsed += wrd[a];
// }
// console.log(wrd === revrsed);

// // Bonus Challenge:Most Frequent Character( print the character that appears the most (excluding spaces).)

// let sentence = "looping is fun".replace(/\s/g,"");
// let freq = {};
// let maxChar = '';
// let maxCount = 0;
// for(let char of sentence){
//     freq[char] = (freq[char] || 0) + 1;
//     if(freq [char]>maxCount){
//         maxCount =freq[char];
//         maxChar = char;
//     }
// }
// console.log(`Most frequent character: ${maxChar} (${maxCount} times)`);

// // Practice set 14: Looping Mastery

// // 01: Count how many numbers from 1 to 100 are divisible by either 4 to 6 but not both (Hint:Use the XOR approach: true !== true)

// for (let i = 1; i <= 100; i++) {
//     if ((i % 4 === 0) !== (i % 6 === 0)) {
//         console.log(i);
//     }
// }

// // 02: Manually reverse a number (No build-in .reverse() or Array.reverse())
// // Input: 12345
// // Expected Output: 54321

// let number = 12345;
// let reverseds = "";

// while (number > 0) {
//     let digit = number % 10;
//     reverseds += digit;
//     number = Math.floor(number / 10);
// }
// console.log("Reversed:", reverseds);

// // 03: Count uppercase and lowercase characters seprately
// // Input: "JavaScript LoOps Are CoOl"

// let str = "JavaScript LoOps Are CoOl";
// let upper = 0, lower = 0;
// for (let char of str) {
//     if (char >= 'A' && char <= 'Z') upper++;
//     else if (char >= 'a' && char <= 'z') lower++;
// }
// console.log("Uppercase letters:", upper);
// console.log("Lowercase:", lower);

// // 04: Print only the duplicate characters from a string (no repeats)(Hint:Use a set to track seen characters)
// // Input:"Loopmaster"
// // Expected Output: 1 o o (if printed once, even if repeated multiple times)

// let word = "loopmaster"
// let printed = new Set();
// for (let char of word) {
//     if (word.indexOf(char) !== word.lastIndexOf(char) && !printed.has(char)) {
//         console.log(char);
//         printed.add(char);
//     }
// }

// // 05: Find the second smallest number in an array(No sort()allowed.must use loop manually.)
// // Input:[12,45,2,19,8,5,5]
// // output: 5

// let num = [12, 45, 2, 19, 8, 5, 5];
// let min = Infinity;
// let second = Infinity;
// for (let n of num) {
//     if (n < min) {
//         second = min;
//         min = n;
//     } else if (n < second && n !== min) {
//         second = n;
//     }
// }
// console.log("Second smallest Numbar:", second);

// // Bonus Challenge: Palindrome Word Filter (From an array of words, print only those that are palindromes).

// let words = ["madam", "racecar", "banana", "level", "loop"];
// for (let word of words) {
//     let reversed = "";
//     for (let a = word.length - 1; a >= 0; a--) {
//         reversed += word[a];
//     }
//     if (word === reversed) {
//         console.log(word);
//     }
// }

// // Practice set 15

// // 01: Print all prime numbers from 1 to 50 (Hint: A numebr is prime if its only divisible by 1 and itself)
// // Expected output 2,3,5,7,11,...etc.

// for (let num = 2; num <= 50; num++) {
//     let isPrime = true;
//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }
//     if (isPrime) {
//         console.log(num);
//     }
// }

// // 02: Count the vowels and consonants in a string (Internship ready)

// let sentence = "Internship Ready";
// let vowels = "aeiou";
// let vowelCount = 0;
// let consonantCount = 0;

// for (let char of sentence.toLowerCase()) {
//     if (char >= 'a' && char <= 'z') {
//         if (vowels.includes(char)) {
//             vowelCount++;
//         } else {
//             consonantCount++;
//         }
//     }
// }
// console.log("Vowels:", vowelCount);
// console.log("Consonants:", consonantCount);

// // 03: Check if two strings are anagrams (sme letters in different order) 
// // input: "listen" and "silent"
// // output: true
// // input: "hello" and "world"
// // output:false
// // (Hint: sort both string and compare)

// function isAnagram(str1, str2){
//     let sorted1 = str1.split("").sort().join("");
//     let sorted2 = str2.split("").sort().join("");
//     return sorted1 === sorted2
// }
// console.log(isAnagram("listen", "silent"));
// console.log(isAnagram("hello", "world"));

// // 04: Find the longest word in a sentence
// // input: "Practice makes a coder perfect" 
// // output: Practice (length 8)

// let sentence4 = "Practice makes a coder perfect";
// let longestWord = "";
// for (let word of sentence4.split(" ")) {
//     if (word.length > longestWord.length) {
//         longestWord = word;
//     }
// }
// console.log("longestWord:", longestWord);

// // 05: find and print all elements that appear more than once in an array (Each duplicate should be printed only once)
// let input = [1, 3, 2, 4, 3, 5, 2, 1];
// let print = new Set();
// for (let num of input) {
//     if (input.indexOf(num) !== input.lastIndexOf(num) && !print.has(num)) {
//         console.log(num);
//         print.add(num);
//     }
// }

// // Bonus Challenge:
// // Find all "Armstrong numbers" between 1 and 1000
// // An Armstrong number is a number that is equal to the sum of the cube of its digits.

// for (let num = 1; num <= 1000; num++){
//     let temp = num;
//     let sum = 0;

//     while (temp > 0){
//         let digit = temp % 10;
//         sum += digit * digit * digit;
//         temp = Math.floor(temp / 10);
//     }

//     if (sum === num){
//         console.log(num); //Armstrong number
//     }
// }

// // Practice set 16

// // 01: Print the factorial of a given number

// let nums = 5;
// let factorial = 1;
// for(let f = 1; f <= nums; f++){
//     factorial *= f;
// }
// console.log("Factorial:", factorial);

// // 02:Print the Fibonacci series up to a given number of terms

// let n =7;
// let a = 0, b = 1;
// console.log("Fibonacci Series:");
// for(let i = 0; i < n; i++){
//     console.log(a);
//     let next = a+b;
//     a = b;
//     b = next;
// }

// // 03: Convert a sentence to title case (Capitalize the first letter of every word)
// let input = "internship preparation is fun"
// let words = input.split(" ");
// let titleCase = "";
// for (let word of words){
//     titleCase += word[0].toUpperCase() + word.slice(1) + " ";
// }
// console.log("Title Case:", titleCase.trim());

// // 04: Remove duplicate from an array

// let number = [1,2,3,2,4,1,5];
// let unique = [];
// for(let num of number){
//     if(!unique.includes(num)){
//         unique.push(num);
//     }
// }
// console.log("Without duplicates:", unique);

// // OR

// let numbers = [1,2,3,2,4,1,5];
// let diff = [...new Set(number)];
// console.log("Without duplicates:", diff);

// // 05: Find the second largest number in an array

// let num = [4,1,9,3,7];
// let max = -Infinity;
// let second = -Infinity;
// for (let n of num ) {
//     if(n > max) {
//         second = max;
//         max = n;
//     }else if (n > second && n !==max){
//         second = n;
//     }
// }
// console.log("Second largest number:", second);

// // Bonus Challenge: Count how many times each character appears in string (excluding spaces)

// let str = "loop loop";
// let charCount = {};

// for (let char of str){
//     if (char !== " "){
//         if(charCount[char]){
//             charCount[char]++;
//         }else {
//             charCount[char] = 1;
//         }
//     }
// }
// console.log("character count:", charCount);

// // Practie set 17 (Intermediate Logic + String Challenges)

// // 01: Check if a given numebr is a perfect number (A number is perfect if it is equal to the sum of its positive divisors excluding itself.)
// // Example: 6 -> 1+2+3=6 -> Perfect Number

// let num = 20;
// let sum = 0;

// for (let i = 1; i < num; i++){
//     if (num % i === 0){
//         sum += i;
//     }
// }
// console.log(num, sum === num ? "is a Perfect Number": "is NOT a Perfect Number")

// // 02: Reverse each word in a sentence (Convert: "Internship makes you stronger" -> "pihsnretni sekam uoy regnorts")

// let sentences = "Internship makes you stronger";
// let reversed = sentences
// .split(" ") //split into words
// .map(word => word.split("").reverse().join("")) //reverse each word
// .join(" "); //join back with spaces
// console.log(reversed);

// // 03: Find the most frequent element in an array

// let nums = [1,3,2,1,4,1,3];
// let freq ={};
// let mostFreq = nums[0];

// for (let num of nums){
//     freq[num] = (freq[num] || 0)+1;
//     if (freq[num] > freq [mostFreq]){
//         mostFreq = num;
//     }
// }
// console.log("Most frequent element:", mostFreq);

// // 04: Check if a sentence is a pangram

// let sentence = "The quick brown fox jumps over the lazy dog";
// let alphabet = "abcdefghijklmnopqrstuvwxyz";
// let lowerSentence = sentence.toLowerCase();
// let isPangram = true;

// for (let letter of alphabet){
//     if(!lowerSentence.includes(letter)){
//         isPangram = false;
//         break;
//     }
// }
// console.log("Is Pangarm?",isPangram);

// // 05: Merge two arrays and remove duplicates

// let arr1 = [1,2,3];
// let arr2 = [3,4,5];
// let merged = [...new Set ([...arr1, ...arr2])];
// console.log(merged);

// // Bonus Challenge: Check if a number is a strong number (A number is strong if the sum of the factorial of its digits equals the number)
// // Example: ->1! + 4! + 5! = 145

// let numStrong = 145;
// let sumStrong = 0;

// for (let digit of numStrong.toString()){
//     let fact = 1;
//     for(let i = 1; i <= digit; i++){
//         fact *= i;
//     }
//     sumStrong += fact;
// }
// console.log(numStrong, sumStrong === numStrong ? "is a strong number" : "is NOT a strong number");

// // Practice set 18: JavaScript Chellenge

// // 01: Sum of Even Numbers (Write a program that calculates the sum of all even numbers between 1 and 50.)

// let sum = 0;
// for(let i = 1; i <= 50; i++){
//     if(i % 2 === 0){
//         sum += i;
//     }
// }
// console.log("sum of even number:", sum);

// // 02: Remove Duplicates from an array

// let fruits = ["apple", "banana", "apple", "orange", "banana"];
// let unique = [];
// for (let fruit of fruits) {
//     if (!unique.includes(fruit)) {
//         unique.push(fruit);
//     }
// }

// console.log("without duplicate:", unique);

// // 03: Count Vowels in a sentence

// let word = "JavaScript is awesome";
// let vowels = "aeiou";
// let count = 0;
// for (let char of word.toLowerCase()) {
//     if (char >= 'a' && char <= 'z' && vowels.includes(char)) {
//         count++;
//     }
// }
// console.log("Vowels Count:", count);

// // 04: Find the longest word in  sentence

// let sentence = "web development is fun";
// let longestWord = " ";
// for (let word of sentence.split(" ")) {
//     if (word.length > longestWord.length) {
//         longestWord = word;
//     }
// }
// console.log("LongestWord:", longestWord);

// // 05: Reverse th words order in a sentence
// let input = "i love programming";
// let reversed = input.split(" ").reverse().join(" ");
// console.log(reversed);


// // 06: Find the second largest number in an array

// let num = [12,45,2,67,34,67]
// let max = -Infinity;
// let second = -Infinity;
// for(let n of num){
//     if (n > max){
//         second = max;
//         max = n;
//     }else if(n > second && n !== max){
//         second = n;
//     }
// }
// console.log("second largest number:",second);

// // Practice set 19: String and array

// // 01: Capitalize the First Letter of Each Word (Write a program that takes a sentence and capitalizes the first letter of each word.)

// let input = "javascript is fun";
// let words = input.split(" ");
// let titleCase = "";
// for (let word of words){
//     titleCase += word[0].toUpperCase() + word.slice(1) + " ";
// }
// console.log("Title Case:",titleCase.trim());

// // 02: Check for Anagram (Write a function that checks if two words are anagrams (Contain the same letters in a different order).Example -> "listen" and "silent" -> true)

// function isAnagram(str1,str2){
//     let sorted1 = str1.split("").sort().join("");
//     let sorted2 = str2.split("").sort().join("");
//     return sorted1 === sorted2
// }
// console.log(isAnagram("listen","silent"));

// // 03: Replace All space with hyphens (convert a sentence so that all spaces are replaced by hyphens (-) Example -> "I love coding" -> "i-love-coding")

// // 04: Remove falsy values from an array (Falsy values are false,0,"",null,undefined,and NaN.)(Example: [0, "hello","", undefined, 42,false] -> ["hello", 42])

// // 05:Find words longer than 5 letters (Given a sentence, return an array of words that have more than 5 letters. (Example : "web development is interesting" -> ["development", "interesting"]))

// // 06: Count how many times a word apperars in a sentence (Example: "I love love coding" and the word "love" -> 2)

// // 07: Find the Smallest Number in an Array Without Using Math.min() (Example: [34, 5, 78, 2, 45] -> 2)

// // Practice set 19 -- JavaScript

// // 01: Factorial of a Number (Write a program that calculates the factorial of any given number n.) (Example: If n=5 -> Output: 120.)

// let n = 5;
// let factorial = 1;
// for (let i = 1; i <= n; i++){
//     factorial *= i;
// }
// console.log(factorial);

// // 02: Palindrome checker (check if a given string is a palindrome (same forward and backword), Ignore spaces and case.) (Example: "Racecar" -> Output: true)

// let sentence = "Racecar";
// let cleanSentence = sentence.toLowerCase().replace(/\s+/g, ""); //remove the space and lowercase
// let reversed = "";

// for(let i = cleanSentence.length - 1; i >= 0; i--){
//     reversed += cleanSentence[i];
// }
// console.log(cleanSentence === reversed);

// // 03:Count Occurrences in Array (Given an array of numbers, count how many times each number appears.) (Example: [1, 2, 2, 3, 1] -> Output: {1: 2, 2: 2, 3: 1}.)

// let num = [1, 2, 2, 3, 1];
// let numCount = {};
// for (let nums of num){
//     if(nums !== " "){
//         if(numCount[nums]){
//             numCount[nums]++;
//         }else{
//             numCount[nums] = 1;
//         }
//     }
// }
// console.log("NumberCount:", numCount);

// // 04:Replace All Spaces (Given a string, replace all spaces with - (hyphen). (Example: "I love JavaScript" -> Output: "I-love-JavaScript").)

// let word = "I love JavaScript";
// let replaced = word.replace(/ /g, "-");
// console.log(replaced); // I-love-JavaScript

// // 05: Find All Prime Numbers in a Range (Write a program that prints all prime numbers between 1 and 50.)

// for (let n = 2; n <= 50; n++){
//     let isPrime = true;
//     for(let i = 2; i <= Math.sqrt(n); i++){
//         if(n % i === 0){
//             isPrime = false;
//             break;
//         }
//     }
//     if(isPrime) console.log(n);
// }

// // 06: Reverse Only Words, Keep Order (Given a sentence, reverse each word individually but keep their order.) (Example: "Hello World" -> Output: "olleH dlroW".)

// let sentences = "hello World";
// let reverse = sentences
// .split(" ") 
// .map(word => word.split("").reverse().join("")) 
// .join(" "); 
// console.log(reverse);

// Practice set 20 

// 01: Sum of Digits (Write a program that takes a number and calculates the sum of its digits.)(Example: 1234 -> 10)

let num = 1234;
let sum = 0;
for(let digits of num.toString()){
    sum+=Number(digits);
}
console.log("sum:",sum);

// 02: Capitalize First Letter of Each Word (Given a sentence, capitalize the first letter of each word.)(Example: "hello world")

let word = "hello world";
let result = word
.split(" ")
.map(w => w.charAt(0).toUpperCase() + w.slice(1))
.join(" ");
console.log(result);

// 03:Find Missing Number (In an array containing numbers from 1 to 10, one number is missing. Find it.) (Example:[1,2,4,5,6,7,8,9,10]->3)

let nums = [1,2,4,5,6,7,8,9,10];
for(let i = 1; i <= 10; i++){
    if(!nums.includes(i)){
        console.log("Missing number:",i);
        break;
    }
}

// 04: Check if Array is Sorted (Write a program to check is an array is sorted is ascending order.) (Example: [1,2,3,4]-> true) (Example: [1,3,2,4]-> false)

let example = [1,2,3,4];
let isAscending = true;
for(let i = 0; i < example.length - 1; i++){
    if(example[i] > example[i + 1]){
        isAscending = false;
        break;
    }
}console.log(isAscending);

// 05: Count Words in a sentence (Write a program that counts the number of words in a given sentence.)(Example: "I love JavaScript" -> 3)

let str = "I love JavaScript";
let wordCount = str.trim().split(/\s+/).length;
console.log("word Count:", wordCount);

// 06: Fibonacci Series (Print the first n numbers of the fibonacci series.) (Example: n = 7-> 0,1,1,2,3,5,8)

let n = 7;
let a = 0, b = 1;
console.log(a);
console.log(b);
for(let i = 2; i < n; i++){
    let next = a + b;
    console.log(next);
    a = b;
    b = next;
}