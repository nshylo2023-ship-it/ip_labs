
function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log("Завдання 1. Сума від 1 до 5:", calculateSum(5));

const multiply = function (a, b) {
    return a * b;
};
console.log("Завдання 2. Добуток 4 * 6:", multiply(4, 6));

const power = (a, b) => a ** b;
console.log("Завдання 3. 2 у степені 5:", power(2, 5));

function harmonicSeries(n) {
    if (n <= 1) {
        return 1;
    }
    return 1 / n + harmonicSeries(n - 1);
}
console.log("Завдання 4. Гармонійний ряд (n = 4):", harmonicSeries(4));

function createMultiplier(multiplier) {
    return function (number) {
        return number * multiplier;
    };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Завдання 5. Подвоєння 7:", double(7));
console.log("Завдання 5. Потроєння 7:", triple(7));

function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

const numbersSet = new Set([10, 20, 30, 40]);
console.log("Завдання 6*. Елементи Set, помножені на 2:");
processSet(numbersSet, (item) => {
    console.log(item * 2);
});