var username = "Lezcano";
var age = 25;
var isDeveloper = true;
console.log(username);
console.log(age);
console.log(isDeveloper);
// union
var id;
id = "abc";
id = 123;
console.log("id:", id);
var user = { name: "Lezcano", age: 25 };
console.log("user:", user);
// literal types
var direction;
direction = "left";
console.log("direction:", direction);
// unknown
var notSure = 4;
notSure = "maybe";
console.log("notSure:", notSure);
// functions
function add(a, b) {
    return a + b;
}
console.log("add(5,3):", add(5, 3));
function logMessage(message) {
    console.log(message);
}
logMessage("Hello World!");
function greet(name, greeting) {
    console.log("".concat(greeting || "Hello", ", ").concat(name));
}
greet("Lezcano");
greet("Lezcano", "Hi");
