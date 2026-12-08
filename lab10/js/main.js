
let n1 = Number(prompt("Завдання 1. Введіть розмір ромба n:"));

for (let i = 1; i <= n1; i++) {
    let row = " ".repeat(n1 - i);
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }
    console.log(row);
}

for (let i = n1 - 1; i >= 1; i--) {
    let row = " ".repeat(n1 - i);
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }
    console.log(row);
}

let n2 = Number(prompt("Завдання 2. Введіть кількість членів ряду n:"));
let sum = 0;
let series = "";

for (let i = 1; i <= n2; i++) {
    sum += 1 / i;
    series += (i === 1) ? "1" : " + 1/" + i;
}

console.log("Ряд:", series);
console.log("Сума ряду S =", sum);

const secret = Math.floor(Math.random() * 20) + 1;
let guess;

do {
    let input = prompt("Завдання 3. Вгадайте число від 1 до 20:");
    if (input === null) break;
    guess = Number(input);

    if (guess < secret) {
        alert("Більше");
    } else if (guess > secret) {
        alert("Менше");
    } else if (guess === secret) {
        alert("Вітаю! Ви вгадали число " + secret);
        console.log("Загадане число:", secret);
    }
} while (guess !== secret);