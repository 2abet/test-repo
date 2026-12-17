const greeting = "Hello and welcome";

function classifyGrade(mark) {
    if (mark < 0 || mark > 100) return "Invalid";
    if (mark >= 40) {
        return "Pass";
    }
    return "Fail";
}

console.log(greeting);
console.log(classifyGrade(39));
console.log(classifyGrade(40));
console.log(classifyGrade(41));
console.log(classifyGrade(101));
