// Create readline interface for console input and output
const readline = require("readline");
const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
});

// Store all vehicle information including name and daily rental price
const vehicles = [
    { name:"Small car", pricePerDay: 45 },
    { name:"Sedan", pricePerDay: 60 },
    { name:"SUV", pricePerDay: 85 },
    { name:"Luxury Car", pricePerDay: 120 },
    { name:"Van", pricePerDay: 100 },
];

// Store optional extra services and their prices
const services = [
    { name:"GPS Navigation", price: 10 },
    { name:"Child Seat", price: 8 },
    { name:"Insurance", price: 15 }
];

// Object to save all input data entered by the user
let userInput = {};
// Object to store all calculated results
let calculationResult = {};

// Array to store quantity of each vehicle
userInput.vehicleQuantities = [];
// Store rental days, initial value is 0
userInput.rentalDays = 0;
// Array to record whether each service is selected
userInput.serviceChoices = [];

// Array to store calculated cost for each vehicle type
calculationResult.eachVehicleCost = [];
calculationResult.vehicleTotal = 0;
calculationResult.serviceTotal = 0;
calculationResult.discount = 0;
calculationResult.finalAmount = 0;
calculationResult.payment = 0;
calculationResult.change = 0;

// Recursion: ask for the quantity of each vehicle
function askVehicleQuantity(CAR) {
    if(CAR >= vehicles.length){
        askRentalDays();
        return;
    }
    rl.question(`How many ${vehicles[CAR].name} do you want? `, function(answer){
        let totalNum = Number(answer);
        userInput.vehicleQuantities[CAR] = totalNum;
        askVehicleQuantity(CAR + 1);
    });
}

// Get rental day input from user
function askRentalDays(){
    rl.question("How many days would you like to rent? ", function(answer){
        userInput.rentalDays = Number(answer);
        askServiceChoice(0);
    });
}

// Recursion: ask user whether to choose each extra service
function askServiceChoice(SVC){
    if(SVC >= services.length){
        calculateCosts();
        printReceipt();
        askPayment();
        return;
    }
    rl.question(`Would you like ${services[SVC].name}? (1=Yes, 0=No): `, function(answer){
        userInput.serviceChoices[SVC] = Number(answer);
        askServiceChoice(SVC + 1);
    });
}

// Calculate all fee: vehicle cost, service cost, discount and final payable amount
function calculateCosts(){
    let sumVehicles = 0;
    let sumServices = 0;

    for(let i = 0; i < vehicles.length; i++){
        let singleTypeCost = userInput.vehicleQuantities[i] * vehicles[i].pricePerDay * userInput.rentalDays;
        calculationResult.eachVehicleCost[i] = singleTypeCost;
        sumVehicles = sumVehicles + singleTypeCost;
    }

    for(let i = 0; i < services.length; i++){
        sumServices = sumServices + userInput.serviceChoices[i] * services[i].price;
    }

    let discount;
    if(sumVehicles >= 300){
        discount = 30;
    }else{
        discount = 0;
    }
    let payableTotal = sumVehicles + sumServices - discount;

    calculationResult.vehicleTotal = sumVehicles;
    calculationResult.serviceTotal = sumServices;
    calculationResult.discount = discount;
    calculationResult.finalAmount = payableTotal;
}

// Print the complete rental receipt on console
function printReceipt(){
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
    for(let i = 0; i < vehicles.length; i++){
        console.log(`${vehicles[i].name}: ${userInput.vehicleQuantities[i]} * $${vehicles[i].pricePerDay} * ${userInput.rentalDays} days = $${calculationResult.eachVehicleCost[i]}`);
    }

    console.log("\nAdditional Services:");
    for(let i = 0; i < services.length; i++){
        let selectedServicePrice = userInput.serviceChoices[i] * services[i].price;
        console.log(`${services[i].name}: $${selectedServicePrice}`);
    }

    console.log("-----------------------------------");
    console.log(`Vehicle rental total: $${calculationResult.vehicleTotal}`);
    console.log(`Additional services: $${calculationResult.serviceTotal}`);
    console.log(`Discount: $${calculationResult.discount}`);
    console.log(`Final amount: $${calculationResult.finalAmount}`);
    console.log("-----------------------------------\n");
}

// Receive payment input, check if money is enough and calculate change
function askPayment(){
    rl.question("Enter your payment amount: $", function(answer){
        calculationResult.payment = Number(answer);
        if(calculationResult.payment < calculationResult.finalAmount){
            console.log(`The payment is insufficient. You need at least $${calculationResult.finalAmount}. Please try again.\n`);
            askPayment();
        }else{
            calculationResult.change = calculationResult.payment - calculationResult.finalAmount;
            console.log(`Payment received: $${calculationResult.payment}`);
            console.log(`Change: $${calculationResult.change}\n`);
            console.log("Thank you for choosing CityDrive!");
            rl.close();
        }
    });
}

// Program starts here, show welcome message
console.log("Welcome to CityDrive Car Rental!\n");
askVehicleQuantity(0);