# Student Grade Calculator — Node.js CLI

**Author:** Bohara Vishal  
**Course:** Web Programming · Week 14.2  
**University:** Gachon University

## Run

```bash
cd week14_2/lab_01_simple_nodejs_server
npm install
npm run grades
```

Node.js 18 or later is recommended (the application uses `node:readline/promises`).

## Features

- Add students and any number of subjects (1–12).
- Enter scores from 0 to 100 with input validation.
- Automatically calculate total, maximum score, average, letter grade and PASS/FAIL.
- View all saved student results.
- Edit an existing student's individual subject score; results recalculate immediately.
- Remove student records with confirmation.
- Save and reload data in `grades.json`.
- Handle a missing or malformed saved file without crashing the menu.

## Grade scale

| Average | Grade | Result |
|---|---|---|
| 90–100 | A | PASS |
| 80–89.99 | B | PASS |
| 70–79.99 | C | PASS |
| 60–69.99 | D | PASS |
| Below 60 | F | FAIL |

The CLI runs in a real terminal. GitHub Pages can display the documentation but cannot run a Node.js process.
