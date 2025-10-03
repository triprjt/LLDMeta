class penguin extends Animal {
  constructor(name, age) {
    super(name, "penguin", age);
  }

  sound() {
    return "quack";
  }
}
