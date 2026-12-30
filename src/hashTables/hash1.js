const students = [
  { id: 101, name: "Ahmed" },
  { id: 102, name: "Ali" },
  { id: 103, name: "Hassan" },
  { id: 104, name: "Usman" },
];

const student = students.find((s) => s.id === 103);

console.log(student);
