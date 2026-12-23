// PROGRAM 1: Even or Odd using if and else
// Import Node.js's built-in readline module.
const readline = require("node:readline");

// Create input (keyboard) and output (screen).
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Ask the user to enter a whole number.
rl.question("Enter a whole number: ", (answer) => {
  // Convert the typed text into a number.
  const number = Number(answer);

  // Check whether the number divides evenly by 2.
  if (number % 2 == 0) {
    // If the remainder is 0, the number is even.
    console.log("Even");
  } else {
    // If the remainder is not 0, the number is odd.
    console.log("Odd");
  }

  // Close the input connection and end the program.
  rl.close();
});
