// 23-quiz.js
const readline = require("readline");
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
 
rl.question("Capital of New Zealand? ", (answer) => {
  if (answer.toLowerCase() === "wellington") {
    console.log("Correct!");
  } else {
    console.log("Wrong. It is Wellington.");
  }
  rl.close();
});
