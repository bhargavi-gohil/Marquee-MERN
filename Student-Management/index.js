const { readStudent,writeStudent } = require("./utils/fileHandler");
console.log("========================");
console.log(" Student Management System ");
console.log("========================");
console.log(" Welcome to Student Management System ");

// step 1 : read existing student data
const students = readStudent();

// step 2 : add new student data
const newStudent = {
    id: 4,
    name: "Prerna",
    age: 20,
    grade: "A"
};
// step 3 : write updated student data back to file
students.push(newStudent);

// writeStudent(students);

// step 4 : save updated data
writeStudent(students);

// step 5 : display

console.log("All Student records");

// console.log(student);
students.forEach(student => {
    // console.log(`Name: ${element.name}, Age: ${element.age}, Grade: ${element.grade}`);
    console.log("------------------------------")
    console.log("ID: ",student.id);
    console.log("Name : ",student.name);
    console.log("Age : ",student.age);
    console.log("Grade :",student.grade);
    console.log();
});
