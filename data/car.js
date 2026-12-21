console.log("car.js loaded");

class Car {
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
  }

  displayInfo() {
    console.log(`${this.#brand} ${this.#model} Speed: ${this.speed} MPH`);
    if (this.isTrunkOpen === true) {
      console.log("Trunk is open");
    } else {
      console.log("Trunk is closed");
    }
  }

  go() {
    this.speed += 5;
  }

  brake() {
    this.speed -= 5;
  }

  openTrunk() {
    if (this.speed != 0) {
      console.log("Please stop first!");
    } else {
      this.isTrunkOpen = true;
    }
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

class RaceCar extends Car {
  accleration;

  constructor(carDetails) {
    super(carDetails);
    this.accleration = carDetails.accleration;
  }

  go() {
    this.speed += this.accleration;
  }
}

const car1 = new Car({
  brand: "Toyota",
  model: "Corolla",
});

const car2 = new Car({
  brand: "Tesla",
  model: "Model shit",
});

const car3 = new RaceCar({
  brand: "McLaren",
  model: "F1",
  accleration: 20,
});

console.log(car1);
console.log(car2);
console.log(car3);

car3.go();
car3.go();
console.log(car3);

/*
car1.go();
car1.go();
car1.brake();

car1.openTrunk();
car1.brake();
car1.openTrunk();

car1.displayInfo();
car2.displayInfo();
*/
