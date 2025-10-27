//encapsulamient
class Car {
  model: string;
  year: number;
  velocity: number;
  private _fuel: number;

  constructor(model: string, year: number, velocity: number, fuel: number) {

    this.model = model;
    this.year = year;
    this.velocity = velocity;
    this._fuel = fuel;
  }

  accelerate(): void {
    console.log('The car is accelerating');
    this.velocity += 100;
  }

  // get velocity(): number {
  //   return this._velocity;
  // }

  get fuel():number {
    return this._fuel
  }
  
  set fuel(value: number) {
    this._fuel = value;
  }

}


const fiat = new Car('Fiat', 2018, 0, 50);

// fiat._velocity = 100; // Error: Property '_velocity' is private and only accessible within class 'Car'.
fiat._fuel = 50; // Error: Property '_fuel' is private and only accessible within class 'Car'.

fiat.accelerate();
fiat.fuel = 45;
const combustible = fiat.fuel;
console.log(combustible);//salida45

const velocidad = fiat.velocity
console.log(velocidad);//salida100

//polimorfismo

class Truck extends Car {
  cargo: number;

  constructor(
    model: string,
    year: number,
    velocity: number,
    fuel: number,
    cargo: number
  ) {
    super(model, year, velocity, fuel);
    this.cargo = cargo;
  }

  accelerate(): void {
    //aca se podria super.accelerate() para llamar al metodo padre
    console.log('The truck is accelerating');
    if (this.cargo < 100) {
      this.velocity += 100;
    } else {
      this.velocity += 50;
    }
  }
}

const truck = new Truck('Volvo', 2020, 0, 100, 80);

truck.accelerate();//salida "accelerating truck"

const velocidadt = truck.velocity
console.log(velocidadt);//salida 100

//si tenemos la llamada super.accelerate() saldria 200 porque llama al metodo genirco de la clase que calcula 100 y luego la de este metodo que suma 100 mas