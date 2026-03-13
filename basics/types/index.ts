let username: string = "Lezcano";
let age: number = 25;
let isDeveloper: boolean = true;

console.log(username);
console.log(age);
console.log(isDeveloper);

// union
let id: string | number;
id = "abc";
id = 123;
console.log("id:", id);

// type alias
type User = { name: string; age: number };
let user: User = { name: "Lezcano", age: 25 };
console.log("user:", user);

// literal types
let direction: "left" | "right";
direction = "left";
console.log("direction:", direction);

// unknown
let notSure: unknown = 4;
notSure = "maybe";
console.log("notSure:", notSure);

// functions
function add(a: number, b: number): number {
  return a + b;
}
console.log("add(5,3):", add(5,3));

function logMessage(message: string): void {
  console.log(message);
}
logMessage("Hello World!");

function greet(name: string, greeting?: string) {
  console.log(`${greeting || "Hello"}, ${name}`);
}
greet("Lezcano");
greet("Lezcano", "Hi");