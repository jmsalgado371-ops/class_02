/* =========================================================
   LOOPS PRACTICE — BASIC (NO NESTED LOOPS)
   Topics:
   - for loops
   - while loops
   - for...of loops
   - for...in loops
   =========================================================
   NOTE ABOUT .push():
   - Use .push(value) to add a value to the END of an array.
========================================================= */


/* =========================
   SECTION 1: FILL IN THE BLANK (WARM-UP)
   ========================= */

// 1) for loop counting up (Goal: 1, 2, 3, 4, 5)
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 2) for loop counting down (Goal: 5, 4, 3, 2, 1)
for (let i = 5; i >= 1; i--) {
  console.log(i);
}

// 3) while loop counting up (Goal: 0, 1, 2)
let w = 0;
while (w < 3) {
  console.log(w);
  w++;
}

// 4) do...while runs at least once (Goal: logs "Hello" once)
let runOnce = false;
do {
  console.log("Hello");
} while (runOnce);

// 5) for...of loop (Goal: logs each fruit)
let fruits = ["apple", "banana", "mango"];
for (let fruit of fruits) {
  console.log(fruit);
}

// 6) for...in loop (Goal: logs each key)
let user = { name: "Calvin", age: 33, email: "x@y.com" };
for (let key in user) {
  console.log(key);
}



/* =========================
   SECTION 2: BASIC FOR LOOPS
   ========================= */

// 7) Use a for loop to log numbers from 0 to 6
let num = [0,1,2,3,4,5,6];
 for( let ber of num){
   console.log(ber);
 }

// 8) Use a for loop to log only even numbers from 2 to 10
// (Hint: increase by 2)
for(let i = 2; i <= 10; i += 2) {
   console.log(i);
}

// 9) Use a for loop to log the numbers 10 to 1 (count down)
for(let i = 10; i >= 1; i-- ){
   console.log(i);
}

// 10) Given the array, use a for loop to log each item
let pets = ["dog", "cat", "fish"];

for(let i in pets){
   console.log(pets[i])
}


/* =========================
   SECTION 3: BASIC WHILE LOOPS
   ========================= */

// 11) Use a while loop to log numbers from 3 to 7
let x = 3;
do{
   console.log(x)
   x++
}while(x <= 7)

// 12) Use a while loop to log numbers from 12 down to 8
let y = 12;
do{
   console.log(y);
   y--
}while(y >= 8)

// 13) Given the array, use a while loop to log each item
let colors = ["red", "blue", "green", "yellow"];
i = 0;
let c =colors[i];

while(i <= 3){
   console.log(c)
   i++;
   c = colors[i];
}


/* =========================
   SECTION 4: LOOPING ARRAYS + TOTALS
   ========================= */

// 14) Sum the numbers in the array using a for loop
let values = [10, 30, 50, 100];
// Create sum = 0, add each element, log sum at the end
for(let i = 0; i < values.length; i++){
   let sum = 0;
   sum += values[i];
   console.log(sum);
}

// 15) Sum the numbers in the array using a for...of loop
let cart = [19.99, 9.99, 4.99];
// Create total = 0, add each number, log total
for(let price of cart){
   let total = 0;
   total += price;
   console.log(total);
}

// 16) Count how many strings are in this array using typeof + for loop
let mixed = ["hi", 12, true, "bye", 99, "ok"];
// count strings using a for loop and typeof
let stringCount = 0;
for (let i = 0; i < mixed.length; i++) {
   if (typeof mixed[i] === "string") {
      stringCount++;
   }
}
console.log(stringCount);



/* =========================
   SECTION 5: BUILDING NEW ARRAYS (USING .push)
   ========================= */

// 17) Build a new array called bigNums with numbers >= 10
let nums = [3, 10, 25, 1, 9, 12];
let bigNums = [];
// Use a loop and bigNums.push(...)
for(let ber of nums)
   if(ber >= 10){
      bigNums.push(ber);
   }

console.log(bigNums);
// 18) Build a new array called longWords with words length >= 5
let words = ["cat", "tiger", "lion", "elephant", "dog"];
let longWords = [];
// Use a loop and longWords.push(...)
for(let x of words)
if (x.length >= 5){
longWords.push(x);
}
console.log(longWords);


/* =========================
   SECTION 6: REVERSE LOOPING
   ========================= */

// 19) Use a for loop to log the array backwards
let letters = ["a", "b", "c", "d"];
for(let g = letters.length; g >= 4 )


// 20) Use a while loop to log the array backwards
let numbers2 = [5, 10, 15, 20];



/* =========================
   SECTION 7: for...in (OBJECTS)
   ========================= */

// 21) Use for...in to log the VALUES of this object
let movie = {
  title: "LOTR",
  year: 2001,
  rating: "PG-13"
};

for(let i in movie){
   console.log(movie[i]);
}
   


// 22) Use for...in to log: "key: value"




/* =========================
   SECTION 8: MINI PROJECT (SINGLE LOOP)
   =========================
   Given test scores:
   - Create passingScores (>= 70)
   - Create failingScores (< 70)
   Use ONE loop and .push()
*/
let scores = [95, 60, 72, 88, 45, 70];
let passingScores = [];
let failingScores = [];

for(let i = 0; i < scores.length; i++ ){
   if(scores[i] >=70){
      passingScores.push(scores[i])
   }if(scores[i] < 70){
      failingScores.push(scores[i])
   }
   console.log(passingScores);
   console.log(failingScores)
}