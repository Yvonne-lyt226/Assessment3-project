const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let students = [];

rl.question("Enter the name of student 1: ", (name) => {
  students.push(name);

  function askNextStudent(count) {
    if (count <=10) {
      rl.question(`Enter the name of student ${count}:`, (name) => {
        students.push(name);
        askNextStudent(count + 1);    });
    }else {

      for (let i = 0; i <students.length; i++) {

        console.log(`welcome,${students[i]}!`);
        console.log("We are happy you are here.");  }
        rl.close();   } }
      
askNextStudent(2); });