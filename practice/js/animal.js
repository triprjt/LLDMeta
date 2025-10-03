class Animal {
  constructor(name, species, age, isMammal = true) {
    this.name = name;
    this.species = species;
    this.age = age;
    this.isMammal = isMammal;
  }

  sound() {
    //Implemented in subclass
  }
}
