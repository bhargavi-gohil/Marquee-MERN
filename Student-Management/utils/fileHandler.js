const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "../data/students.json");

// read 

function readStudent() {
    const data = fs.readFileSync(filePath, "utf-8");
    const students = data.trim() ? JSON.parse(data) : [];


    return students;
}

// export fun
module.exports = { readStudent };