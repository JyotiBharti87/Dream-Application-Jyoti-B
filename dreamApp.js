// KidCompass 

/* PSEUDOCODE — DreamApp >>> KidCompass 
START
   Show welcome message with emojis.

  Ask parent for first name.
     If name is empty, ask again until filled.

  Ask parent for last name.
     If last name is empty, ask again until filled.

  Ask parent for age.
     If age is less than 18, ask again until valid.

  Ask parent for phone number.
     If phone number is not 10 digits, ask again until valid.

   Ask parent for PIN code.
    If PIN code is not 5 digits, ask again until valid.

   Ask parent to attest the information (yes/no).
     If yes → save profile.
     If no  → show message that confirmation is required.

*/

const input = require('readline-sync');   // Import the readline-sync library so we can prompt the user  — Module: Values, Data Types, and Operations.

console.log("\u{1F9D2} \u{1F467} Welcome to KidCompass! \u{1F46A} \u{1F60A}"); // log a  greeting with Unicode emojis — Module: Stringing Characters Together (Unicode & string literals).

// <<<<<<<<<<<<<<<<<<<<<< Parent Profile >>>>>>>>>>>>>>>>>>>>>>>>>>>>>

let parentFirstName = input.question("Please, enter your First Name: ").trim(); 
// Ask for the parent's first name, trim removes extra spaces — Modules: Values/Data Types (variables), Stringing Characters Together (trim).

while (parentFirstName === "") {                        
  // Re-prompt until the input is not empty — Module: Control Structures & Logic 
  console.log("Name cannot be empty.");                 
  // Give feedback to the user — Module: Stringing Characters Together (string output).
  parentFirstName = input.question("Please, enter your First Name: ").trim(); 
  // Ask again & trim — Modules: Values/Data Types (variables), Stringing Characters Together (trim).
}

let parentLastName = input.question(`Hello, ${parentFirstName}! Enter your Last Name: `).trim(); 
// Use a template literal to include the first name in the prompt, then trim — Module: Stringing Characters Together (template literals, trim).

while (parentLastName === "") {                         
  // Require a non-empty last name — Module: Control Structures & Logic .
  console.log("Last name cannot be empty.");            
  // log message  — Module: Stringing Characters Together.
  parentLastName = input.question("Please, enter your Last Name: ").trim(); 
  // Ask again & trim — Modules: Values/Data Types; Stringing Characters Together.
}

let parentAge = input.questionInt("Enter your age: ");  
// questionInt read an integer (reprompts until a whole number) — Module: Values/Data Types (numbers & conversion) + readline-sync usage.

while (parentAge <= 18 ) {                               
  // Validate that age is greater than 18 — Module: Control Structures & Logic (comparison + loop).
  console.log("Please enter a valid Age !");            
  // Message for correct input — Module: Stringing Characters Together.
  parentAge = input.questionInt("Enter your age: ");    
  // Re-ask as an integer — Module: Values/Data Types.
}

let parentPhone = input.question("Enter your phone number (10 digits): ").trim(); 
// Get phone number as a string then trim it — Modules: Values/Data Types; Stringing Characters Together (trim).

while (isNaN(parentPhone) || parentPhone.length !== 10) { 
  // Validate numeric-only & exact length 10 — Modules: Values/Data Types (type/NaN), Control Structures & Logic (compound condition).
  console.log("Enter a valid 10-digit phone number.");  
  // print error message — Module: Stringing Characters Together.
  parentPhone = input.question("Enter your phone number (10 digits): ").trim(); 
  // ask again for input — Modules: Values/Data Types; Stringing Characters Together.
}

let pinCode = input.question("Enter your area PIN code (5 digits): ").trim(); 
// Ask for a postal code — Modules: Values/Data Types; Stringing Characters Together (trim).

while (isNaN(pinCode) || pinCode.length !== 5) {        
  // Ensure exactly 5 numeric characters — Modules: Values/Data Types; Control Structures & Logic.
  console.log("Enter a valid 5-digit PIN code.");       
  // ask to enter a numeric 5 digit pincode — Module: Stringing Characters Together.
  pinCode = input.question("Enter your area PIN code (5 digits): ").trim(); 
  // Re-prompt question — Modules: Values/Data Types; Stringing Characters Together.
}

let attestParentProfile = input                          
  .question(`Hello Parent: ${parentFirstName} ${parentLastName}!\nThank you for connecting with us.\nPlease attest that all information given by you is accurate. (yes/no): `).trim().toLowerCase();              
  // Ask the user to attest- multi-line template literal,	String Interpolation with \n — Module: Stringing Characters Together (template literals, escape sequences).                                   
  // Normalize whitespace — Module: Stringing Characters Together (trim).                                      
  // .toLowerCase()- Normalize case for easy comparison — Module: Stringing Characters Together (string methods).

if (attestParentProfile === "yes") {                    
  // If the user attests using strict equality operator — Module: Control Structures & Logic (if/else).
  console.log("Thank you! Your information has been saved."); 
  // Confirmation message — Module: Stringing Characters Together.
} else {                                                
  // Otherwise, warn them — Module: Control Structures & Logic.
  console.log("You must confirm the information to proceed."); 
  // Message — Module: Stringing Characters Together.
}

// <<<<<<<<<<<<<<<<<<<< Kid Profiles >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>Start questions for Kid Profiles.
    /*Ask parent to add a kid.
     Ask for kid's name (cannot be empty).
     Ask for kid's age.
      If age is 15 or under → ask for hobbies (comma separated).
       Otherwise → show message that kid is not qualified.
    Ask if parent wants to add notes for this kid. (Autistic, ADHD, people-first language)
    Save kid's profile (name, age, hobbies, notes).
     Ask if parent wants to add another kid.
       If parent says “yes”, repeat all kid profile steps again.*/

let kidProfile = [];                                    
// Start an empty array to hold multiple kid objects — Module: Building Arrays (create & grow arrays).

let addAnotherKid = "yes";                              
// Control flag for the loop (string choice) — Module: Values/Data Types,and operations.

while (addAnotherKid === "yes") {                       
  // Repeat while the parent wants to add kids — Module: Control Structures & Logic .
  let kidName = input.question("Please, enter your Kid Name: ").trim(); 
  // Ask for kid name & trim — Modules: Values/Data Types; Stringing Characters Together.
  while (kidName === "") {                              
    // Strict equality check while kidName is empty — Module: Control Structures & Logic.
    console.log("Name cannot be empty.");               
    // print Message — Module: Stringing Characters Together.
    kidName = input.question("Please, enter your Kid Name: ").trim(); 
    // Re-ask to enter— Modules: Values/Data Types; Stringing Characters Together.
  }

  let kidAge = input.questionInt("Please, enter your Kid's Age: "); 
  // questionInt() prompt to fill Kid age as an integer — Module: Values/Data Types, and operations.

  let kidHobbies = [];                                  
  // Start with an empty hobbies array — Module: Building Arrays.

  if (kidAge <= 15) {                                   
    // If the kid is in the supported age range — Module: Control Structures & Logic .
    const hobbiesInput = input.question("List a few interests of your Kid (comma separated): "); 
    // Ask for comma-separated hobbies — Module: Stringing Characters Together .
    kidHobbies = hobbiesInput                           
      .split(",")                                       
      // Convert string into an array — Module: Using Arrays .
      .map(h => h.trim())                               
      // Clean each hobby string — Module: Using Arrays .
      .filter(h => h.length > 0);                       
      // Remove empty entries — Module: Using Arrays - Array .length Property.
  } else {                                              
    // If age is not qualified — Module: Control Structures & Logic.
    console.log("Kid age is not qualified! It should be under 15 years. \u{1F614}"); 
    // Helpful message with unicode — Module: Stringing Characters Together .
  }

  let notesKid = input.question("Do you want to add notes about your Kid? Write it here or just press Enter: "); 
  // Optional input for notes — Module: Stringing Characters Together.

  const kidObj = {                                      
    // Create a kid profile object — Module: Creating & Using Objects .
    nameOfKid: kidName,                                 
    age: kidAge,                                        
    hobbies: kidHobbies,                                
    notes: notesKid,                                    
    pinCode: pinCode                                    
  };
  kidProfile.push(kidObj);                              
  // Store the object in our array — Module: Building Arrays (.push).

  addAnotherKid = input.question("Do you want to add another Kid? (yes/no): ").trim().toLowerCase(); 
  // Ask to continue; normalize whitespace/case — Module: Stringing Characters Together.

  while (addAnotherKid !== "yes" && addAnotherKid !== "no" ) { 
    // Validate only "yes" or "no" — Module: Control Structures & Logic .
    console.log("Please answer with 'yes' or 'no'.");  
    // ask to enter only yes or no — Module: Stringing Characters Together.
    addAnotherKid = input.question("Do you want to add another Kid? (yes/no): ").trim().toLowerCase(); 
    // Re-ask question — Module: Stringing Characters Together.
  }
}

//  <<<<<<<<<<< Summary Output >>>>>>>>>>>>
/* Show summary of all kids:
     For each kid → display name, age, hobbies, and notes.
     If no hobbies or notes → show “none”.

   Show a final message about matching families, connecting, and sending requests.

   */

console.log("\nKid profile Summary");                   
// Section header with a newline — Module: Stringing Characters Together (escape sequences).

for (let i = 0; i < kidProfile.length; i++) {           
  // Iterate over the array using its length — Module: Using Arrays (length, indexing) + Control Structures (for loop).
  const kid = kidProfile[i];                            
  // Access the i-th kid — Module: Using Arrays .

  console.log(`Kid ${i + 1}: ${kid.nameOfKid} — Age ${kid.age}`); 
  // Interpolate fields from the kid object — Modules: Stringing Characters Together (template literals), Creating & Using Objects (dot notation).

  if (kid.hobbies.length > 0) {                         
    // Only print hobbies if present — Modules: Using Arrays (length), Control Structures.
    console.log("  Hobbies: " + kid.hobbies.join(", ")); 
    // Join array into a readable string — Module: Using Arrays (.join).
  } else {                                              
    console.log("  Hobbies: (none)");                   
    // Fallback text — Module: Stringing Characters Together.
  }

  if (kid.notes && kid.notes.trim() !== "") {           
    // Print notes if non-empty after trimming — Modules: Stringing Characters Together (trim) + Control Structures (truthy check).
    console.log("  Notes: " + kid.notes);               
  } else {                                              
    console.log("  Notes: (none)");                     
  }
}

const finalMessage = `                                  
Thank you for your Interest!
We will show matched families in your area. You can filter by distance.
If you want to connect with a family, click 'Send request'. If they accept your request, you will get a notification and can start chatting.
We suggest adding family pictures; it helps other families trust your profile.`;
// Multiline template literal to print a final message — Module: Stringing Characters Together (template literals).

console.log(finalMessage);                              
// Output the message — Module: Stringing Characters Together.

// <<<<<<<<<<<Matching Demos (Array Skills)>>>>>>>>>>>  
/*Demonstrate array skills:
     Show first three names from a sample list of kids.
     Sort a list of ages and display them.
     Sort kids by age from youngest to oldest.
     Find kids by matching PIN code.*/

const matchedKid = ["Amy","Julie","Dalton","Dallas","Robert","Amilia"]; 
// A sample names array — Module: Building Arrays (literals).

const fewkidsOption = matchedKid.slice(0,3);            
// Take the first three names — Module: Using Arrays (.slice).
console.log("\nTop 3:", fewkidsOption);                 
// Show the result — Module: Stringing Characters Together.

const matchedKidAge = [12,9,4,1,7];                     
// Another array (numbers) — Module: Building Arrays.

matchedKidAge.sort((a,b) => a-b);                       
// Sort numbers ascending — Module: Using Arrays (.sort with comparator).
console.log("Ages sorted:", matchedKidAge);             
// Display sorted ages — Module: Stringing Characters Together.

const possibleMatchingKids = [                          
// Array of kid objects (name, age, pin) — Modules: Building Arrays (array of objects), Creating & Using Objects .
  {name: "Amy" , age:4,  pinCode: 13245},
  {name: "Julie" , age:2, pinCode: 23006},
  {name: "Mario", age:3,  pinCode: 56339},
  {name: "Dalton" , age:1, pinCode: 12345},
  {name: "Robert" , age:5, pinCode: 23456},
  {name: "Amilia", age:7, pinCode: 56789},
  {name: "Ajay" , age:11, pinCode: 12005},
  {name: "Jose" , age:9,  pinCode: 20456},
  {name: "Dallas", age:13, pinCode: 56089}
];

possibleMatchingKids.sort((a,b) => a.age - b.age);      
// Sort objects by their age field — Module: Using Arrays (.sort on objects).

console.log("Kids by age:", possibleMatchingKids.map(k => `${k.name}(${k.age})`)); 
// Map to readable labels "Name(Age)" — Module: Using Arrays (.map) + Stringing Characters Together .

const matchedKidPincode = possibleMatchingKids.filter(kid => kid["pinCode"] == pinCode); 
// Filter by matching pinCode; bracket notation demo — Module: Using Arrays (.filter) + Creating & Using Objects .

console.log("PIN matches:", matchedKidPincode);         
// Print matches — Module: Stringing Characters Together.

const appFeedback = input.question("\nDo you have any feedback/suggestions to make app better? "); 
// Final prompt for feedback — Module: Stringing Characters Together (strings & input).

console.log("Thank you for your time.\nHappy connecting!"); 
// Closing message with newline escape — Module: Stringing Characters Together.