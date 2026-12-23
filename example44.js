const readline = require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

let count = 0;
const totalStudents = 10;

function askStudent() {
    if (count === 10) {
        console.log("All 10 students have been welcomed.");
        rl.close();
        return;
    }

rl.question(`Student ${count + 1}, what is your name? `, (name) => {
    console.log(`Welcome, ${name}!`);
    console.log("We are happy you are here.");
    count++;
    askStudent();
  });
}

askStudent();