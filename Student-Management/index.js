console.log("========================");
console.log(" Student Management System ");
console.log("========================");

console.log(" Welcome to Student Management System ");

const { readStudent } = require("./utils/fileHandler");
const student = readStudent();

console.log("All Student records");

console.log(student);