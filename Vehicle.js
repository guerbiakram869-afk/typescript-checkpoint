// Implement the Car class
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Create an instance of Car and call start method
var myCar = new Car("Toyota", "Camry", 2024);
console.log("Created car: ".concat(myCar.year, " ").concat(myCar.make, " ").concat(myCar.model));
myCar.start();
