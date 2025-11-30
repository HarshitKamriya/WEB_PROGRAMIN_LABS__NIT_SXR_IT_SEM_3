class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  averageMarks() {
    return this.marks.reduce((a,b) => a + b) / this.marks.length;
  }

  grade() {
    let avg = this.averageMarks();
    if (avg >= 90) return "A";
    if (avg >= 75) return "B";
    if (avg >= 50) return "C";
    return "F";
  }
}

// Example
let s = new Student("Alice", [92, 88, 76]);
console.log(s.averageMarks()); // Average
console.log(s.grade());        // Grade
