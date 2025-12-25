// Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

// Implement the Car class
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Car engine started");
    }
}

// Create an instance of Car and call start method
const myCar = new Car("Toyota", "Camry", 2024);
console.log(`Created car: ${myCar.year} ${myCar.make} ${myCar.model}`);
myCar.start();
