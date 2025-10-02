
let studentName = "Ronald";
const school = "Lyceum of the Philippines University";
var year = 2025;


console.log("Student:", studentName, "School:", school, "Year:", year);


let a = 10, b = 5;
console.log("Addition:", a + b);
console.log("Multiplication:", a * b);
console.log("Comparison (a > b):", a > b);


if (a > b) {
    console.log("a is greater than b");
} else if (a === b) {
    console.log("a is equal to b");
} else {
    console.log("a is less than b");
}


console.log("Counting 1 to 5 using a loop:");
for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}


let message = "Welcome to JavaScript!";
console.log("Message length:", message.length);
console.log("Uppercase:", message.toUpperCase());
console.log("Substring (0–7):", message.substring(0, 7));


function greetUser(name) {
    return "Hello, " + name + "! Nice to meet you.";
}
console.log(greetUser(studentName));


let student = {
    name: "Ronald Galope",
    course: "BSIT",
    year: "4th Year",
    displayInfo: function() {
        return this.name + " is taking " + this.course + " (" + this.year + ")";
    }
};
console.log(student.displayInfo());


function showAlert() {
    alert("This is an example of JavaScript in action!");
}
