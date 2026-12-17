<<<<<<< HEAD
const greeting = "Welcome to the grading system!!!!";
=======
const greeting = "Hello Students!";
>>>>>>> main

function classifyGrade(mark) {
    if (mark > 39) {
        return "Pass";
    }
    return "Fail";
}

console.log(greeting);
console.log(classifyGrade(39));
console.log(classifyGrade(40));
console.log(classifyGrade(41));
console.log(classifyGrade(100));