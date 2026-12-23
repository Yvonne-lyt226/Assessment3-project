const readline = require("readline");
const rl = readline.createInterface ({ 
    input: process.stdin, 
    output: process.stdout });

const vehicles = [
    { name:"samll car", PricePerDay: 45 },
    { name:"Sadan", PricePerDay: 60 },
    { name:"SUV", PricePerDay: 85 },
    { name:"Luxury Car", PricePerDay: 120 },
    { name:"Van", PricePerDay: 100 },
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
    rl.question(`How many ${vehicles[CAR].name}s? `, function(answer){
        let quantity = Number(answer);
        userInput.vehicleQuantities[CAR] = quantity;
        askVehicleQuantity(CAR + 1);
    });
}

function askRentalDays(){
    rl.question(" How many days do you want to rent? ", function(answer){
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
    rl.question(`Do you want ${services[SVC].name}? (1=Yes, 0=No): `, function(answer){
        userInput.serviceChoices[SVC] = Number(answer);
        askServiceChoice(SVC + 1);
    });
}

function calculateCosts(){
    let vehicleTotal = 0;
    let serviceTotal = 0;

    for(let i = 0; i < vehicles.length; i++){
        let cost = userInput.vehicleQuantities[i] * vehicles[i].pricePerDay * userInput.rentalDays;
        calculationResult.eachVehicleCost[i] = cost;
        vehicleTotal = vehicleTotal + cost;
    }

    for(let i = 0; i < services.length; i++){
        serviceTotal = serviceTotal + userInput.serviceChoices[i] * services[i].price;
    }

    let discount;
    if(vehicleTotal >= 300){
        discount = 30;
    }else{
        discount = 0;
    }
    let finalAmount = vehicleTotal + serviceTotal - discount;

    calculationResult.vehicleTotal = vehicleTotal;
    calculationResult.serviceTotal = serviceTotal;
    calculationResult.discount = discount;
    calculationResult.finalAmount = finalAmount;
}

function printReceipt(){
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
    for(let i = 0; i < vehicles.length; i++){
        console.log(`${vehicles[i].name}: ${userInput.vehicleQuantities[i]} x $${vehicles[i].pricePerDay} x ${userInput.rentalDays} days = $${calculationResult.eachVehicleCost[i]}`);
    }

    console.log("\nAdditional Services:");
    for(let i = 0; i < services.length; i++){
        let servicePrice = userInput.serviceChoices[i] * services[i].price;
        console.log(`${services[i].name}: $${servicePrice}`);
    }

    console.log("-----------------------------------");
    console.log(`Vehicle rental total: $${calculationResult.vehicleTotal}`);
    console.log(`Additional services: $${calculationResult.serviceTotal}`);
    console.log(`Discount: $${calculationResult.discount}`);
    console.log(`Final amount: $${calculationResult.finalAmount}`);
    console.log("-----------------------------------\n");
}

function askPayment(){
    rl.question("Enter payment amount: $", function(answer){
        calculationResult.payment = Number(answer);
        if(calculationResult.payment < calculationResult.finalAmount){
            console.log(`Payment is insufficient! You need at least $${calculationResult.finalAmount}. Please enter payment again.\n`);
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

function printReceipt(){
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
    for(let i = 0; i < vehicles.length; i++){
        console.log(`${vehicles[i].name}: ${userInput.vehicleQuantities[i]} x $${vehicles[i].pricePerDay} x ${userInput.rentalDays} days = $${calculationResult.eachVehicleCost[i]}`);
    }

    console.log("\nAdditional Services:");
    for(let i = 0; i < services.length; i++){
        let servicePrice = userInput.serviceChoices[i] * services[i].price;
        console.log(`${services[i].name}: $${servicePrice}`);
    }

    console.log("-----------------------------------");
    console.log(`Vehicle rental total: $${calculationResult.vehicleTotal}`);
    console.log(`Additional services: $${calculationResult.serviceTotal}`);
    console.log(`Discount: $${calculationResult.discount}`);
    console.log(`Final amount: $${calculationResult.finalAmount}`);
    console.log("-----------------------------------\n");
}

function askPayment(){
    rl.question("Enter payment amount: $", function(answer){
        calculationResult.payment = Number(answer);
        if(calculationResult.payment < calculationResult.finalAmount){
            console.log(`Payment is insufficient! You need at least $${calculationResult.finalAmount}. Please enter payment again.\n`);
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