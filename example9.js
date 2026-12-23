const readline = require("readline");

// 2. Create an input interface
const userInput = readline.createInterface({input: process.stdin,
output: process.stdout });

// 3. Create a function
function checkAge(answer) {
    // 4. Convert text into a number
    let age = Number(answer);

    // 5. Display the age
    console.log("Your age is: " + age);
    // 6. Check the age
    if (age >= 18) {
        console.log("You are an adult");
    } else {
        console.log("You are under 18");
    }
    // 7. Close the input interface
    userInput.close();
}

// 8. Ask the user for their age input
userInput.question("Enter your age: ", checkAge);
