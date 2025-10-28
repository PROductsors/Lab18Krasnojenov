// Завдання 1
const numbers = [5, 12, 8, 3, 10];

const result = numbers
    .filter(n => n % 2 === 0)
    .map(n => n * 2);

console.log(result);

// Завдання 2
function calculateSum(a, b) {
    return a + b;
}

console.log(calculateSum(5, 7));

// Завдання 3
const student = {
    name: "Костя",
    age: 19,
    group: "IT-21",

    getInfo: function() {
        console.log("Ім'я: " + this.name);
        console.log("Вік: " + this.age);
        console.log("Група: " + this.group);
    }
};

student.getInfo();