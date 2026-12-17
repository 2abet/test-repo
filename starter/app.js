const greeting = "Hi";

function classifyGrade(mark) {
    if (mark > 40) {
        return "Pass";
    }
    return "Fail";
}

console.log(greeting);
console.log(classifyGrade(39));
console.log(classifyGrade(40));
