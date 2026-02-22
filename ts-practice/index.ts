// Basic variables
let name: string = "Parth";
let age: number = 22;
let isStudent: boolean = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);

// Function with types
function add(a: number, b: number): number {
  return a + b;
}

let result = add(10, 20);
console.log("Addition result:", result);

// Array with types
let numbers: number[] = [1, 2, 3, 4];
console.log("Numbers:", numbers);

// Object with type
let user: {
  id: number;
  name: string;
} = {
  id: 1,
  name: "Parth"
};

console.log("User:", user);

// Interface
interface Person {
  firstName: string;
  lastName: string;
  age: number;
}

let person: Person = {
  firstName: "Parth",
  lastName: "Tejani",
  age: 22
};
console.log("Person:", person);