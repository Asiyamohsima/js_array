const students = [
  { name: "Ali", marks: 75 },
  { name: "Sara", marks: 45 },
  { name: "John", marks: 90 }
];
const updatedStudents=students.map(student=>({
    ...student,
    status: student.marks >= 50 ? "Pass" : "Fail"
}));
console.log(updatedStudents);