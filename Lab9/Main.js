// Завдання 1
console.log(a); // undefined
var a = 10;
// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;
// console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c = 30;
// Завдання 2
function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }
    console.log(x); // 5
    // console.log(y); // ReferenceError: y is not defined
    // console.log(z); // ReferenceError: z is not defined
}
testScope();
// Завдання 3
console.log(5 + "5"); // "55"
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false
// Завдання 4
const person = {
    name: "John",
    age: 30
};
person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }
// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable (не спрацює)
Object.freeze(person);
person.age = 40;
console.log(person); // { name: "John", age: 31, city: "New York" } (не змінився через Object.freeze)
// Завдання 5
function checkType(value) {
    return typeof value;
}
console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"

