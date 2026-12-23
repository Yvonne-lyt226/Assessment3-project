let total = 0;
const marks = [55, 40, 70]; // input
for (let i = 0; i < 3; i++) {
  total = total + marks[i];
}
const average = total / 3;
if (average >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}

