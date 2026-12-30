const students = [
  { id: 101, name: "Ahmed" },
  { id: 102, name: "Ali" },
  { id: 103, name: "Hassan" },
  { id: 104, name: "Usman" },
];

const student = students.find((s) => s.id === 103);

console.log(student);

function hash(key) {
  let total = 0;

  for (let i = 0; i < key.length; i++) {
    total += key.charCodeAt(i);
  }

  return total % 10;
}
