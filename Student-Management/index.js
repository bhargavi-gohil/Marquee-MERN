console.log("========================");
console.log(" Student Management System ");
console.log("========================");

console.log(" Welcome to Student Management System ");

const { readStudent } = require("./utils/fileHandler");
const student = readStudent();

console.log("All Student records");

// console.log(student);
student.forEach(student => {
    // console.log(`Name: ${element.name}, Age: ${element.age}, Grade: ${element.grade}`);
    console.log("------------------------------")
    console.log("ID: ",student.id);
    console.log("Name : ",student.name);
    console.log("Age : ",student.age);
    console.log("Grade :",student.grade);
    console.log();
});
