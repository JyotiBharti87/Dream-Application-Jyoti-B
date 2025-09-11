//DreamApp (Unit 0)

const input = require('readline-sync');

//Show welcome message with emojis.
console.log("\u{1F9D2} \u{1F467} Welcome to KidCompass! \u{1F46A} \u{1F60A}");

//Parent Profile

//Ask parent for first name. If name is empty, ask again until filled.

let parentFirstName = input.question("Please, enter your First Name: ").trim();
while (parentFirstName === "") {
  console.log("Name cannot be empty.");
  parentFirstName = input.question("Please, enter your First Name: ").trim();
}

// Ask parent for last name. If last name is empty, ask again until filled.

let parentLastName = input.question(`Hello, ${parentFirstName}! Enter your Last Name: `).trim();
while (parentLastName === "") {
  console.log("Last name cannot be empty.");
  parentLastName = input.question("Please, enter your Last Name: ").trim();
}

// Ask parent for age. 
// If age is less than 18, ask again until valid.

let parentAge = input.questionInt("Enter your age: "); 
while (parentAge <= 18 ) {
  console.log("Please enter a valid Age !: ");
  parentAge = input.questionInt("Enter your age: ");
}
 
// Ask parent for phone number.
// If phone number is not 10 digits, ask again until valid.

let parentPhone = input.question("Enter your phone number (10 digits): ").trim(); 
while (isNaN(parentPhone) || parentPhone.length !== 10) {
  console.log("Enter a valid 10-digit phone number.");
  parentPhone = input.question("Enter your phone number (10 digits): ").trim();
}

// Ask parent for PIN code. 
// If PIN code is not 5 digits, ask again until valid.

let pinCode = input.question("Enter your area PIN code (5 digits): ");
while (isNaN(pinCode) || pinCode.length !== 5) {
  console.log("Enter a valid 5-digit PIN code.");
  pinCode = input.question("Enter your area PIN code (5 digits): ");
}

// Ask parent to attest the information (yes/no).

//If yes → save profile.

//If no → show message that confirmation is required.

let attestParentProfile = input.question(`Hello Parent: ${parentFirstName} ${parentLastName}!\nThank you for connecting with us.\nPlease attest that all information given by you is accurate.(yes/no): `).trim().toLowerCase();

if (attestParentProfile === "yes") {
  console.log("Thank you! Your information has been saved.");
} else {
  console.log("You must confirm the information to proceed.");
}


// Start question for Kid Profiles.


let kidProfile = []; //Empty list to hold all kid profiles.

let addAnotherKid = "yes"; //Ask parent to add a kid.
while (addAnotherKid === "yes") {

 //Ask for kid's name (cannot be empty).

let kidName = input.question("Please, enter your Kid Name: ").trim();
while (kidName === "") {
  console.log("Name cannot be empty.");
  kidName = input.question("Please, enter your Kid Name: ").trim();
}

// 2.Ask for kid's age.

let kidAge = input.questionInt("Please, enter your Kid's Age: ");

// If age is 15 or under

let kidHobbies = []; //Empty array for hobbies

if (kidAge <= 15) {
  const hobbiesInput = input.question("List a few interests of your Kid (comma separated): "); //ask for hobbies (comma separated).
  kidHobbies = hobbiesInput.split(",").map(h => h); //split each hobbies
} else {
  console.log("Kid age is not qualified! It should be under 15 years. \u{1F614}");
}

// 3. Ask if parent wants to add notes for this kid. (Autistic, ADHD ,  people-first language etc.)
let notesKid = input.question("Do you want to add notes about your Kid? Write it here or just press Enter: ");

// 4. Save kid's profile (name, age, hobbies, notes).
kidProfile.push({
  nameOfKid: kidName,
  age: kidAge,
  hobbies: kidHobbies,
  notes: notesKid,
  pinCode: pinCode
});

// 5. Ask if parent wants to add another kid.

// If parent says “yes” , repeat all kid profile steps again.

addAnotherKid = input.question("Do you want to add another Kid? (yes/no): ").trim().toLowerCase();
while (addAnotherKid !== "yes" && addAnotherKid !== "no" ) { 
  console.log("Please answer with 'yes' or 'no'."); // only take input as yes or no
  addAnotherKid = input.question("Do you want to add another Kid? (yes/no): ").trim().toLowerCase();
}
}

// Kid profile Summary

//Show summary of all kids:

//For each kid → display name, age, hobbies, and notes.

//If no hobbies or notes → show “none”.

console.log("Kid profile Summary");
for (let i = 0; i < kidProfile.length; i++) { 
  const kidArray = kidProfile[i];
  
console.log(`Kid ${i + 1}: ${kidArray.nameOfKid} — Age ${kidArray.age}`); //adding i + 1 , so output will be kid 1 not Kid 0.

// Hobbies check
if (kidArray.hobbies.length > 0) {
   console.log("  Hobbies: " + kidArray.hobbies.join(", "));
} else {
   console.log("  Hobbies: (none)");
}

// Notes check
if (kidArray.notes !== "") {
    console.log("Notes: " + kidArray.notes);
} else {
    console.log("Notes: (none)");
}
}

let finalMessage = ("Thank you for your Interest!\nWe will show matched families in your area. You can filter by distance.\nIf you want to connect with a family, click 'Send request'. If they accept your request, you will get a notification and can start chatting.\nWe suggest adding family pictures; it helps other families trust your profile.");

console.log(finalMessage);


//Following are the assumed steps that would be happening to match the kids profile

//Show first three names from a sample list of kids.

let matchedKid = ["Amy","Julie","Dalton","Dallas", "Robert", "Amilia"];
let fewkidsOption = matchedKid.slice(0,3);
console.log(fewkidsOption);

//Sort a list of ages and display them.
let matchedKidAge= [12,9,4,1,7];
matchedKidAge.sort((a,b) => a-b);
console.log(matchedKidAge);



// Sort kids by age from youngest to oldest.
let possibleMatchingKids = [
    {name: "Amy" , age:4, pinCode: 13245},
    {name: "julie" , age:2, pinCode: 23006},
    {name: "Mario", age:3, pinCode: 56339},
    {name: "Dalton" , age:1, pinCode: 12345},
    {name: "Robert" , age:5, pinCode: 23456},
    {name: "Amilia", age:7, pinCode: 56789},
    {name: "Ajay" , age:11, pinCode: 12005},
    {name: "Jose" , age:9, pinCode: 20456},
    {name: "Dallas", age:13, pinCode: 56089}
];
possibleMatchingKids.sort((a,b) => a.age - b.age);
console.log(possibleMatchingKids);

// Find kids by matching PIN code.

let matchedKidPincode = possibleMatchingKids.filter(kid => kid.pinCode == pinCode);
console.log(matchedKidPincode);
 
// asking for feedback at the end 
let appFeedback = input.question("Do you have any feedback/suggestions to make app better?");
console.log ("Thank you for you time.\nHappy connecting!")