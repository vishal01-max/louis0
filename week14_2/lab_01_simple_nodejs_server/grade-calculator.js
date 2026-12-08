// Student Grade Calculator — Week 14.2
// Bohara Vishal | Gachon University
// Run: npm run grades

const fs = require("node:fs");
const path = require("node:path");
const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const DATA_FILE = path.join(__dirname, "grades.json");
const PASS_MARK = 60;

const rl = readline.createInterface({ input, output });
let students = [];

function gradeFor(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function resultFor(student) {
  const total = student.subjects.reduce((sum, subject) => sum + subject.score, 0);
  const maximum = student.subjects.length * 100;
  const average = student.subjects.length ? total / student.subjects.length : 0;
  return {
    name: student.name,
    subjects: student.subjects,
    total,
    maximum,
    average: Number(average.toFixed(2)),
    grade: gradeFor(average),
    status: average >= PASS_MARK ? "PASS" : "FAIL"
  };
}

async function askNonEmpty(prompt) {
  while (true) {
    const value = (await rl.question(prompt)).trim();
    if (value) return value;
    console.log("Please enter a value; this field cannot be blank.");
  }
}

async function askNumber(prompt, min, max) {
  while (true) {
    const raw = (await rl.question(prompt)).trim();
    const value = Number(raw);
    if (raw !== "" && Number.isFinite(value) && value >= min && value <= max) {
      return value;
    }
    console.log(`Enter a valid number from ${min} to ${max}.`);
  }
}

async function collectSubjects() {
  const count = await askNumber("Number of subjects (1-12): ", 1, 12);
  const subjects = [];
  for (let i = 0; i < count; i++) {
    const name = await askNonEmpty(`Subject ${i + 1} name: `);
    const score = await askNumber(`${name} score (0-100): `, 0, 100);
    subjects.push({ name, score });
  }
  return subjects;
}

function printResult(student, index) {
  const result = resultFor(student);
  console.log(`\n${index === undefined ? "" : `${index + 1}. `}${result.name}`);
  console.log("─".repeat(52));
  for (const subject of result.subjects) {
    console.log(`  ${subject.name.padEnd(24)} ${String(subject.score).padStart(6)}/100`);
  }
  console.log("─".repeat(52));
  console.log(`  Total:   ${result.total}/${result.maximum}`);
  console.log(`  Average: ${result.average.toFixed(2)}%`);
  console.log(`  Grade:   ${result.grade}`);
  console.log(`  Status:  ${result.status}`);
}

function showAll() {
  if (!students.length) {
    console.log("\nNo students yet. Choose 1 to add a student.");
    return;
  }
  console.log("\nSTUDENT RESULTS");
  students.forEach((student, index) => printResult(student, index));
}

async function addStudent() {
  const name = await askNonEmpty("Student name: ");
  const subjects = await collectSubjects();
  students.push({ name, subjects });
  console.log(`\n${name} added successfully.`);
  printResult(students[students.length - 1]);
}

async function chooseStudent() {
  if (!students.length) {
    console.log("\nThere are no student records to select.");
    return -1;
  }
  students.forEach((student, index) => {
    console.log(`${index + 1}. ${student.name}`);
  });
  const selected = await askNumber("Select student number: ", 1, students.length);
  return selected - 1;
}

async function editStudent() {
  const index = await chooseStudent();
  if (index < 0) return;
  const student = students[index];
  console.log(`\nEditing scores for ${student.name}`);
  student.subjects.forEach((subject, i) => {
    console.log(`${i + 1}. ${subject.name}: ${subject.score}/100`);
  });
  const subjectIndex = await askNumber("Select subject number to change: ", 1, student.subjects.length) - 1;
  const subject = student.subjects[subjectIndex];
  subject.score = await askNumber(`New score for ${subject.name} (0-100): `, 0, 100);
  console.log("\nScore updated. The result has been recalculated:");
  printResult(student);
}

async function removeStudent() {
  const index = await chooseStudent();
  if (index < 0) return;
  const confirmation = (await rl.question(`Remove ${students[index].name}? (y/N): `)).trim().toLowerCase();
  if (confirmation === "y" || confirmation === "yes") {
    const [removed] = students.splice(index, 1);
    console.log(`${removed.name} removed.`);
  } else {
    console.log("Removal cancelled.");
  }
}

function loadStudents() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const saved = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    if (!Array.isArray(saved)) throw new Error("Saved data must be an array.");
    return saved.filter(student =>
      student && typeof student.name === "string" &&
      Array.isArray(student.subjects) &&
      student.subjects.every(subject =>
        subject && typeof subject.name === "string" &&
        Number.isFinite(subject.score) && subject.score >= 0 && subject.score <= 100
      )
    );
  } catch (error) {
    console.error(`Could not load grades.json: ${error.message}`);
    return [];
  }
}

function saveResults() {
  const results = students.map(resultFor);
  fs.writeFileSync(DATA_FILE, JSON.stringify(results, null, 2) + "\n", "utf8");
  console.log(`\nSaved ${results.length} student record(s) to grades.json.`);
}

function showMenu() {
  console.log("\n======================================");
  console.log("       STUDENT GRADE CALCULATOR");
  console.log("======================================");
  console.log("1. Add student");
  console.log("2. View all results");
  console.log("3. Edit student scores");
  console.log("4. Remove student");
  console.log("5. Save results");
  console.log("0. Exit");
}

async function main() {
  students = loadStudents();
  console.log(`Loaded ${students.length} saved student record(s).`);
  try {
    while (true) {
      showMenu();
      const choice = (await rl.question("Choose an option: ")).trim();
      if (choice === "1") await addStudent();
      else if (choice === "2") showAll();
      else if (choice === "3") await editStudent();
      else if (choice === "4") await removeStudent();
      else if (choice === "5") saveResults();
      else if (choice === "0") {
        const save = (await rl.question("Save before exit? (Y/n): ")).trim().toLowerCase();
        if (save !== "n" && save !== "no") saveResults();
        console.log("Goodbye!");
        break;
      } else console.log("Invalid option. Choose 1, 2, 3, 4, 5 or 0.");
    }
  } finally {
    rl.close();
  }
}

main().catch(error => {
  console.error("Application error:", error.message);
  rl.close();
  process.exitCode = 1;
});
