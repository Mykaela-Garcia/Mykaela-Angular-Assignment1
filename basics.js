// Variables are like labeled boxes that store information
let studentName = "Mykaela Garcia";
let age = 22;
let isLearningAngular = true;

// Functions are like recipes - they do specific tasks when called
function introduceYourself() {
    console.log("Hello! My name is" + studentName);
    console.log("I am" + age + "years old");
    console.log("Am I learning Angular? " + isLearningAngular);
}

// Call the function to make it run
introduceYourself();

// Arrays are like lists
let favoriteFoods = ["lasagna", "fries", "milktea"];
console.log("My favorite foods are:");
for (let i = 0; i < favoriteFoods.length; i++) {
    console.log("- " + favoriteFoods[i]);
}

// Objects are like containers with labeled compartments
let student = {
    name: studentName,
    age: age,
    course: "ACT",
    skills: ["HTML", "CSS", "Learning JavaScript"]
};

console.log("Student information:");
console.log(student);