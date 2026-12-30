const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "../data/students.json");

// read 
function readStudent() {
    const data = fs.readFileSync(filePath, "utf-8");
    const students = data.trim() ? JSON.parse(data) : [];


    return students;
}
// write student data
function writeStudent(students) {
    const data = JSON.stringify(students,null,4);
    fs.writeFileSync(filePath, data, "utf-8");
    // return data;
}

// Asynchronous reading
function readStudentAsync(callback) {
    fs.readFile(filePath, "utf-8", (err, data) => {
        if (err) {
            callback(err, null);
            return;
        }
        try {
            const students = data.trim() ? JSON.parse(data) : [];
            callback(null, students);
        } catch (error) {
            callback(error, null);
        }
    });
}
// Asynchronous writing
function writeStudentAsync(student,callback) {
    const data = JSON.stringify()
}

// export fun
module.exports = {
    readStudent,
    writeStudent,
    readStudentAsync
    
};