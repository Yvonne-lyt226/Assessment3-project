const car = {
    brand:"Toyota",
    model:"Corolla",
    year:2020,
    color:"Blue",
    speed:0
}

console.log(car.brand);
console.log(car.model);

car.speed = 50
car.color = "Red";
car.owner = "Sam";

console.log(car.owner + " drives a " + car.color + " " + car.brand + " " + car.model + ".");
console.log("Speed: " + car.speed + " km/h");
console.log(car);