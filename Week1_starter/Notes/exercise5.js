/* =========================================================
   EXERCISES — SWITCH, WHILE, DO...WHILE (BEGINNER)
   =========================================================
   RULES:
   - Do NOT use functions
   - Do NOT use for, for...of, or for...in
   - Use ONLY:
     • switch
     • while
     • do...while
     • console.log
*/


/* =========================
   SECTION 1: SWITCH (BASICS)
   ========================= */

// 1) Create a variable called day with the value "Monday".
//    Use a switch statement to log:
//    "Start of the week" for Monday
//    "Midweek" for Wednesday
//    "Weekend" for Saturday or Sunday
//    "Unknown day" for anything else
//let day = "Monday";
//switch(day){
  // case "Monday":
 //   console.log("Start of the week")
 //    break;
 //    case "Wednesday":
 //     console.log("Midweek");
  //     break;
 //      case "Saturday": day === "Saturday"
   
        //console.log("Weekend");
      //  break;
    //    default:
  //      console.log("Unknown day");
//}




// 2) Create a variable called role with value "editor".
//    Use switch to log:
//    "Admin access" for "admin"
//    "Editor access" for "editor"
//    "Viewer access" for "viewer"
//    "No access" for anything else
//let role = "editor";
//switch(role){
   //case "admin": role === "admin"
    //console.log("admin access")
    //break;
    //case "editor": role === "editor"
    //console.log("editor access")
    //break;
   // case "viewer": role ==="viewer"
   // console.log("viewer access")
    //break;
   // default:
  //    console.log("No access");
//}




/* =========================
   SECTION 2: WHILE LOOPS
   ========================= */

// 3) Use a while loop to log numbers from 1 to 5
let i = 0;
//while(i <= 5){
   //console.log(i);
  // i++;
//}




// 4) Use a while loop to log numbers from 10 down to 1
//let i2 = 10
//while(i2 >= 0){
   //console.log(i2);
  // i2--;
//}





// 5) Given the array below, use a while loop to log each color
//let colors = ["red", "blue", "green"];
//while( i  < colors.length){
   //console.log(colors[i]);
  // i++
//}




/* =========================
   SECTION 3: do...while LOOPS
   ========================= */

// 6) Use a do...while loop to log numbers from 1 to 3
//i = 1;
//do{
  // console.log(i);
//i++
//}while(i <= 3 );





// 7) Use a do...while loop to log the message
//    "Loop ran at least once" exactly one time
//do{
  // console.log('Loop ran at least once');
//}while(false);




/* =========================
   SECTION 4: ARRAY LOOPING (BACKWARDS)
   ========================= */

// 8) Given the array below, write a while loop that logs
//    the elements from LAST to FIRST

//let animals = ["dog", "cat", "bird", "fish"];
//let x = animals.length -1
//while( x >= 0){
  // console.log(animals[x]);
 //  x--
//}



/* =========================
   MINI PROJECT
   =========================
   Simulate a simple menu system

   - Create a variable called choice with value "b"
   - Use switch to log:
     "You chose option A"
     "You chose option B"
     "You chose option C"
     "Invalid option"
*/
let choice = "b";

switch(choice){
case "a": choice === "a";
console.log("you chose option A");
break;
case "b": choice === "b";
console.log("you chose option B");
break;
case "c": choice === "c";
console.log("you choose option C");
break;
default:
   console.log("invalid option")

}