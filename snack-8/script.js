const students = [
  {
    id: 1,
    name: "Marco Lanci",
    age: 32,
    class: "3C",
  },
  {
    id: 2,
    name: "Mario Banfi",
    age: 34,
    class: "4A",
  },
  {
    id: 3,
    name: "Luigi Banzi",
    age: 33,
    class: "5B",
  },
];

// Recupera la classe dello studente 'Marco Lanci'
const studentName = "Marco Lanci";
let classFinder = "";

students.forEach((student) => {
  if (student.name === studentName) {
    classFinder = student.class;
  }
});

console.log(classFinder);

// Risultato: '3C'
