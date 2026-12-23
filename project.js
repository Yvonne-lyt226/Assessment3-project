const readline = require("readline");
const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
});

const vehicles = [
    { name:"Small car", pricePerDay: 45 },
    { name:"Sedan", pricePerDay: 60 },
    { name:"SUV", pricePerDay: 85 },
    { name:"Luxury Car", pricePerDay: 120 },
    { name:"Van", pricePerDay: 100 },
];

const services = [
    { name:"GPS Navigation", price: 10 },
    { name:"Child Seat", price: 8 },
    { name:"Insurance", price: 15 }
];

let userInput = {};
let calculationResult = {};

userInput.vehicleQuantities = [];
userInput.rentalDays = 0;
userInput.serviceChoices = [];

calculationResult.eachVehicleCost = [];
calculationResult.vehicleTotal = 0;
calculationResult.serviceTotal = 0;
calculationResult.discount = 0;
calculationResult.finalAmount = 0;
calculationResult.payment = 0;
calculationResult.change = 0;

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

function askRentalDays(){
    rl.question("How many days would you like to rent? ", function(answer){
        userInput.rentalDays = Number(answer);
        askServiceChoice(0);
    });
}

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
    if(sumVehicles + sumServices >= 300){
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

function printReceipt(){
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
    for(let i = 0; i < vehicles.length; i++){
        console.log(`${vehicles[i].name}: ${userInput.vehicleQuantities[i]} x $${vehicles[i].pricePerDay} x ${userInput.rentalDays} days = $${calculationResult.eachVehicleCost[i]}`);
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

function askPayment(){
    rl.question("Enter your payment amount: $", function(answer){
        calculationResult.payment = Number(answer);
        if(calculationResult.payment >= calculationResult.finalAmount){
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

console.log("Welcome to CityDrive Car Rental!\n");
askVehicleQuantity(0);