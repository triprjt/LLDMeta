class zoo {
  constructor(name) {
    this.name = name;
    this.animals = [];
  }

  addAnmial(name, type) {
    this.animals.push(name);
  }

  removeAnimal(animalName) {
    this.animals.filter((animal) => animal.name !== animalName);
  }

  getAnimalBySpecie(speciesName) {
    return this.animals.filter(
      (animal) => this.animals.species === speciesName
    );
  }

  getTotalAnimals() {
    return this.animals.length;
  }
}
