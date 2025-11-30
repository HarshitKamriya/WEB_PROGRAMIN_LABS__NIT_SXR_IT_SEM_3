class Person {
  constructor(name, birthYear) {
    this.name = name;
    this.birthYear = birthYear;
  }

  age() {
    const currentYear = new Date().getFullYear();
    return currentYear - this.birthYear;
  }
}

let p = new Person("Bob", 2002);
console.log(p.age());
