const greeting = "Welcome to the grading system!";

function classifyGrade(mark) {
    if (mark > 39) {
        return "Pass";
    }
    return "Fail";
}

console.log(greeting);
console.log(classifyGrade(39));
console.log(classifyGrade(40));
