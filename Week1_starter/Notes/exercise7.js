/* =========================================================
   EXERCISES — break/continue, nested loops, array methods
   RULES:
   - Use console.log() to test
   ========================================================= */


/* =========================
   SECTION 1: break (STOP EARLY)
   ========================= */

// 1) Use a for loop to log numbers 0 to 9.
//    Stop the loop when the number is 6 using break.
for(let i = 0; i <= 9; i++)
    {
   if( i === 7){
   break;
};
console.log(i);
    };

// 2) Given the array below, loop through it and stop when you reach "STOP".
//    Log each item BEFORE you stop.
let commands = ["RUN", "JUMP", "STOP", "WAIT", "END"];
for(let i =0;i < commands.length; i++){
    if(commands[i] === "STOP"){
      break
    };
    console.log(commands[i]);
    }




// 3) Given the array below, search for "Bob".
//    Loop through and when you find "Bob", log "Found Bob!" then break.
let people = ["Alice", "Sam", "Bob", "Jordan", "Taylor"];
for(i= 0;i < people.length;i++){
   if(people[i] === "Bob"){
      console.log("Found bob");
      break;
   }
}


/* =========================
   SECTION 2: continue (SKIP ITEMS)
   ========================= */

// 4) Use a for loop to log numbers 1 to 10.
//    Skip logging 4 and 7 using continue.
for(i = 1; i <= 10 ;i++ ){
   if(i === 4){
       continue;}
   if(i === 7){
      continue;}
   console.log(i);
}


// 5) Given the array below, log every item except "spam".
let foods = ["eggs", "spam", "bacon", "spam", "toast"];
for(i = 0; i < foods.length; i++){
   if(foods[i] === "spam"){
      continue;
   }
   console.log(foods[i]);
}



// 6) Given the array below, log only numbers that are >= 50.
//    Use continue to skip numbers less than 50.
let scores = [100, 45, 67, 20, 88, 49, 50];
for( i =0; i < scores.length; i++){
   if(scores[i] <= 50){
      continue;
   }
   console.log(scores[i]);
}


/* =========================
   SECTION 3: NESTED LOOPS (BASIC)
   ========================= */

// 7) Create a nested loop that logs coordinate pairs (i, j)
//    i should go from 1 to 2
//    j should go from 1 to 3
//    Example output: 1 1, 1 2, 1 3, 2 1, 2 2, 2 3
for(let i = 1; i <= 2; i++){
   for( let j= 1;j <= 3;j++){
      console.log(i,j);
   }
}



// 8) Given the students array below, use nested loops to log:
//    "<student name> -> <grade>"
const students = [
  { name: "Ava", grades: [91, 72, 88] },
  { name: "Noah", grades: [60, 85, 79] },
  { name: "Mia", grades: [100, 94, 97] }
];
//for(let student of students){
  //for(let g of student.grades){
    // console.log(student.name, "->", g)

   //}
//}


// 9) Using the same students array,
//    log ONLY the grades that are 80 or higher.
//    Use continue to skip grades below 80.

for(let A of students){
   for(let x of A.grades)
   if(x > 80){
      console.log(x)
   }
}   



/* =========================
   SECTION 4: ARRAY METHODS (NO ADVANCED METHODS)
   ========================= */

// 10) concat
// Create two arrays and combine them using concat.
// Log the combined array.
let group1 = ["A", "B"];
let group2 = ["C", "D"];

let contacto = group1.concat(group2);
console.log(contacto);


// 11) slice
// Using slice, create a new array that contains the middle 3 items.
// Log the new array.
let letters = ["a", "b", "c", "d", "e"];

let pica = letters.slice(1,5)
console.log(pica);

// 12) splice
// Remove 2 items starting at index 1.
// Log the updated array.
let colors = ["red", "blue", "green", "yellow"];
colors.splice(1,2);
console.log(colors);


// 13) indexOf
// Log the index of "banana".
let fruits = ["apple", "banana", "cherry", "banana"];
console.log(fruits.indexOf("banana"));



// 14) push / pop
// Add "Done" to the end, then remove the last item.
// Log the array after each step.
let steps = ["Start", "Middle"];
steps.push ("done");
console.log(steps);
steps.pop([2]);
console.log(steps);

// 15) unshift / shift
// Add "FIRST" to the start, then remove the first item.
// Log the array after each step.
let line = ["second", "third"];
line.unshift("FIRST");
console.log(line);
line.shift();
console.log(line);