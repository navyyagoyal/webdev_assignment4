let studentName = "Navya Goyal";
let subject1 = 85; // Web Development
let subject2 = 88; // Python Programming
let subject3 = 82; // CSE103

// 2. Calculate total marks and percentage using arithmetic operators
let totalMarks = subject1 + subject2 + subject3;
let percentage = (totalMarks / 300) * 100;

console.log("Student Name:", studentName);
console.log("Marks:", subject1 + ", " + subject2 + ", " + subject3);
console.log("Total Marks:", totalMarks + " / 300");
console.log("Percentage:", percentage.toFixed(2) + "%");

// 3. Determine grade using if / else if / else
let grade;
if (percentage >= 75) {
    grade = "A";
} else if (percentage >= 60 && percentage <= 74) {
    grade = "B";
} else if (percentage >= 40 && percentage <= 59) {
    grade = "C";
} else {
    grade = "Fail";
}
console.log("Grade:", grade);

// 4. Scholarship eligibility using comparison (>) and logical (&&) operators
if (percentage > 80 && subject1 > 60 && subject2 > 60 && subject3 > 60) {
    console.log("Scholarship Status: Eligible for scholarship");
} else {
    console.log("Scholarship Status: Not eligible for scholarship");
}

// 5. Print all even numbers from 1 to 20 and their sum using a for loop and %
console.log("\nEven numbers from 1 to 20:");
let evenSum = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
        evenSum += i;
    }
}

console.log("Sum of even numbers from 1 to 20:", evenSum);
