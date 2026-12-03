# INS3064 — Weekly Assignments & Submission Guide

**Course:** INS3064 — Multimedia Design and Web Development
**Applies to:** all in-class exercises and homework, Weeks 1–15
**Language rule:** every note, README, commit message, code comment and video title in your repository **must be written in English**.

This guide answers four questions:

1. Which repository do I submit? → [§1 Repository](#1-repository-ins3064-studentid)
2. How must the repository be organised? → [§2 Folder structure](#2-folder-structure-by-week-and-by-assignment)
3. How do I record and hand in the videos? → [§3 OBS videos & YouTube playlist](#3-obs-videos--youtube-playlist)
4. How is the midterm grade calculated? → [§4 Midterm grading](#4-midterm-grading-60-portfolio--40-exam)

The full list of assignments, week by week, is in [§5](#5-assignment-list-by-week).

---

## 1. Repository: `INS3064-<StudentID>`

| Case | What you do |
|---|---|
| **You do not have a repo yet** | Create a new GitHub repository named **`INS3064-<StudentID>`**, e.g. `INS3064-22070123`. GitHub does not allow spaces, so use a hyphen. |
| **You already have a repo for this course** | Keep it — do **not** start over. Rename it to `INS3064-<StudentID>` (*Settings → Repository name*; GitHub keeps a redirect from the old URL), reorganise it into the structure in §2, then **submit the link again** in the class Google Sheet. Write the old repository name in the root `README.md` under "Previous repository name". |

Rules:

- One repository per student for the whole course. All weeks live in the same repo.
- Visibility: follow the access setting announced in the class Telegram group (public, or private with the instructor added as a collaborator).
- Commit regularly. A single commit that uploads seven weeks of work the night before the deadline will be checked for authorship.
- Never commit videos, ZIP files, `vendor/`, `node_modules/` or real passwords. Use a `.gitignore`.
- Commit messages are in English, e.g. `Week 03: add register.php with server-side validation`.

---

## 2. Folder structure by week and by assignment

Each week has its own folder. Inside it, the in-class exercise and the homework are kept apart, and every assignment folder has a short English `README.md`.

```
INS3064-<StudentID>/
├── README.md                     # Student info, links table (code + video for every assignment)
├── .gitignore
├── week-01/
│   ├── README.md                 # Week notes in English (template below)
│   ├── exercise/
│   │   ├── README.md
│   │   ├── hello.php             # Exercise A
│   │   ├── personal.php          # Exercise B
│   │   └── greeting.php          # Exercise C (bonus)
│   └── homework/
│       ├── README.md
│       └── portfolio.php
├── week-02/
│   ├── README.md
│   ├── exercise/   (bmi.php, multiplication.php, primes.php)
│   └── homework/   (grade_calculator.php)
├── ...
├── week-08/
│   └── README.md                 # Review notes; the midterm exam is taken in class
├── week-09/ ... week-15/
└── project/                      # Capstone "Campus Club Hub" (club-hub/), from Week 3 onward
```

Naming rules:

- Folders: `week-01` … `week-15` (two digits, lowercase, hyphen).
- Keep the **exact file names** printed on each exercise / homework sheet (`portfolio.php`, `university_db.sql`, …) so the grader can find them.
- Weeks 10–15 build on the same app (`contact_manager/`, then `product_app/`). Keep a **separate snapshot** in each week's `homework/` folder so every week can be graded on its own. Do not overwrite last week's folder.
- SQL work (Weeks 4–7) goes in `.sql` files that run from top to bottom in phpMyAdmin without errors.
- To run locally, clone or copy the repo into `C:\xampp\htdocs\` and open `http://localhost/INS3064-<StudentID>/week-NN/...`.

### Root `README.md` template

```markdown
# INS3064 — <Full Name> (<StudentID>)

- Class: <class code>
- YouTube playlist: <playlist URL>
- Previous repository name (if renamed): <old name or "none">

| Week | Assignment | Code | Video |
|---|---|---|---|
| 01 | Exercise — Introduction to PHP | [week-01/exercise](week-01/exercise) | <YouTube URL> |
| 01 | Homework 01 — Portfolio | [week-01/homework](week-01/homework) | <YouTube URL> |
| ... | ... | ... | ... |
```

### Week / assignment `README.md` template (English only)

```markdown
# Week 01 — Introduction to PHP

## Assignment
Homework 01 — Personal portfolio page (`portfolio.php`)

## How to run
1. Copy the repo into `C:\xampp\htdocs\`.
2. Start Apache in XAMPP.
3. Open http://localhost/INS3064-<StudentID>/week-01/homework/portfolio.php

## What I built
- ...

## What I learned
- ...

## Problems and how I solved them
- ...

## Demo video
<YouTube URL>
```

---

## 3. OBS videos & YouTube playlist

**Code without a video is not graded as complete.** The video proves that the code runs on your machine and that you understand it.

### Recording

- Record with **OBS Studio**, screen capture at 1280×720 or higher, with **your own voice narrating**. Webcam is optional.
- One video per assignment:
  - **Homework:** 1–2 minutes, covering every item in the sheet's *Video Checklist — What to Show*.
  - **In-class exercise:** 1–3 minutes, showing Exercise A and B (and C if attempted) running.
- Each video must show: (1) the page or SQL running in the browser / phpMyAdmin with no errors, (2) the main code in your editor, (3) a short explanation of how the key part works.
- Narration in English is preferred. Titles, descriptions and on-screen notes must be in English.
- Do not edit out errors you fixed live; you can mention them.

### YouTube playlist

- Create **one playlist** on your own channel: **`INS3064 - <StudentID> - <Full Name>`**.
- Visibility: **Unlisted** or **Public** (never Private). Check the link while signed out.
- Video title format: **`INS3064 | W01 | Homework 01 | Portfolio | <StudentID>`** or **`INS3064 | W01 | Exercise | Introduction to PHP | <StudentID>`**.
- Video description: the GitHub link to that assignment's folder.
- Order the playlist by week.

### Hand-in

1. Push code to `INS3064-<StudentID>`.
2. Put each video URL in the root `README.md` table and in the week `README.md`.
3. Enter the **repository URL** and the **playlist URL** in the class Google Sheet (row for your Student ID).
4. Deadlines and the Sheet link are announced in the class Telegram group. Late rule: Monday 23:59 grace day at −20%, then 0 (see `schedule.md`).

---

## 4. Midterm grading: 60% portfolio + 40% exam

$$
\text{Midterm} = 0.40 \times \text{Code} + 0.20 \times \text{Video} + 0.40 \times \frac{\text{Exam}}{10}
$$

All parts are on a 10-point scale (the midterm exam is marked out of 100 in `exams/midterm/rubric.md`, so it is divided by 10).

| Component | Weight | What is graded |
|---|---|---|
| **Code** (GitHub repo) | **40%** | Weeks 1–7: 7 in-class exercises + 7 homework |
| **Video** (YouTube playlist) | **20%** | One OBS video per graded assignment, Weeks 1–7 |
| **Midterm exam** (practical, Week 8) | **40%** | `exams/midterm/rubric.md`, 100 points |
| **Total** | **100%** | = midterm grade |

> The 60% portfolio is split 40% code / 20% video. The instructor may change this split, but the portfolio total stays at 60% and the exam at 40%.

### 4.1 Code rubric (10 points)

| Criterion | Points | Full marks when |
|---|---|---|
| Assignment correctness | 6.0 | Average of the 14 assignment marks (each on its own sheet's 10-point rubric) × 0.6. Homework sheets weigh Functionality, Code Quality, Design and Creativity; exercises use their *Grading (10 points)* table. |
| Repository & structure | 1.5 | Repo named `INS3064-<StudentID>`; `week-NN/exercise` and `week-NN/homework` folders; exact file names from the sheets; `.gitignore`; regular commits with English messages. |
| English documentation | 1.5 | Root README with links table; a README in every week / assignment folder using the template; code comments in English. |
| Code quality | 1.0 | Consistent indentation, meaningful names, no dead code, escaped output (`htmlspecialchars`) where user input is echoed, SQL files run cleanly from top to bottom. |
| **Total** | **10** | |

### 4.2 Video rubric (10 points)

Scored for each video, then averaged over all graded assignments in Weeks 1–7.

| Criterion | Points | Full marks when |
|---|---|---|
| Checklist coverage | 4.0 | Every item in the sheet's Video Checklist (or Exercise A/B/C) is shown. |
| Working demo | 2.0 | Runs on `localhost` / phpMyAdmin with no errors or warnings. |
| Explanation | 2.0 | The student explains the key code in their own words, not just scrolls. |
| Recording quality | 1.0 | OBS capture, readable code (zoom in), clear audio, within the time limit. |
| Playlist & title | 1.0 | In the correct playlist, correct title format, link in the README, viewable while signed out. |
| **Total** | **10** | |

### 4.3 Deductions and integrity

| Situation | Effect |
|---|---|
| Assignment code pushed but no video | Video score for that assignment = 0, and its code mark is capped at 50%. |
| Video exists but code is missing from the repo | Code mark for that assignment = 0. |
| Notes / READMEs not in English | English documentation criterion = 0. |
| Late (Monday grace day) | −20% of the earned mark for that assignment. |
| After the grace day | 0 for that assignment. |
| Copied code, or cannot explain own code when asked | 0 for the assignment; the instructor may call an oral check. |

### 4.4 Worked example

Code 8.0, Video 7.5, Exam 72/100:
`0.40 × 8.0 + 0.20 × 7.5 + 0.40 × 7.2 = 3.20 + 1.50 + 2.88 = 7.58` → **midterm 7.6**.

---

## 5. Assignment list by week

Legend: **(R)** required · **(B)** bonus · ✅ counted in the midterm portfolio · ➡️ after the midterm (same repo, structure and video rules; graded under the end-of-course components).

### Part 1 — PHP Foundation

| Week | Topic | In-class exercise → `week-NN/exercise/` | Homework → `week-NN/homework/` | Midterm |
|---|---|---|---|---|
| 01 | Introduction to PHP | A. Hello, PHP! — `hello.php` (R) · B. Personal Info Page — `personal.php` (R) · C. Time-based Greeting — `greeting.php` (B) | **HW01** Personal portfolio — `portfolio.php` | ✅ |
| 02 | Programming with PHP | A. BMI Calculator — `bmi.php` (R) · B. Multiplication Table — `multiplication.php` (R) · C. Prime Numbers — `primes.php` (B) | **HW02** Grade calculator — `grade_calculator.php` | ✅ |
| 03 | Dynamic Websites and Forms | A. Contact Form — `contact.php` (R) · B. Calculator Form — `calculator.php` (R) · C. Login Form — `login.php` (B) | **HW03** Registration + survey flow — `register.php`, `survey.php`, `summary.php` | ✅ |

### Part 2 — MySQL & Database

| Week | Topic | In-class exercise → `week-NN/exercise/` | Homework → `week-NN/homework/` | Midterm |
|---|---|---|---|---|
| 04 | Introduction to MySQL | A. Student Database (R) · B. Product Database (R) · C. Library Database (B) — `session04_exercise.sql` | **HW04** University database — `university_db.sql` | ✅ |
| 05 | Introduction to SQL | A. Basic CRUD (R) · B. Advanced Queries (R) · C. Reporting (B) — `session05_exercise.sql` | **HW05** 10 commented queries — `university_queries.sql` | ✅ |
| 06 | Database Design | A. Blog DB Design (R) · B. E-commerce DB Design (R) · C. Normalize This (B) — `session06_exercise.sql` | **HW06** Bookstore ERD + schema — `bookstore_erd.md`, `bookstore_db.sql` | ✅ |
| 07 | Advanced SQL | A. JOIN Queries (R) · B. Reporting with Aggregates (R) · C. Complex Queries (B) — `session07_exercise.sql` | **HW07** 10 bookstore queries — `bookstore_queries.sql` | ✅ |

### Part 3 — Midterm

| Week | Topic | In-class work | Homework | Midterm |
|---|---|---|---|---|
| 08 | Review & Midterm Exam | Review exercise (optional practice, not graded): A. Registration Form · B. SQL Review · C. Online Course DB Design — `session08_exercise.php`, `session08_exercise.sql` | **HW08** Study-guide checklist — no submission | **Midterm practical exam, 90 min = 40%** |

### Part 4 — Integration & Advanced

| Week | Topic | In-class exercise → `week-NN/exercise/` | Homework → `week-NN/homework/` | Midterm |
|---|---|---|---|---|
| 09 | Error Handling and Debugging | A. Safe Form Processing with try/catch (R) · B. Custom Exceptions (R) · C. Error Logger (B) | **HW09** Calculator with custom exceptions, logging, session history — `calculator.php` | ➡️ |
| 10 | PHP with MySQL | A. Connect & Read (R) · B. Full CRUD (R) · C. Pagination & Search (B) | **HW10** Contact Manager (PDO CRUD) — `contact_manager/` (`setup.sql`, `config.php`, `index.php`, `add.php`, `edit.php`, `delete.php`, `style.css`) | ➡️ |
| 11 | Programming Techniques | A. Product Model Class (R) · B. MVC Mini Project (R) · C. Interface & Abstract Class (B) | **HW11** Contact Manager refactored to MVC — `contact_manager/` (`public/index.php`, `app/core`, `app/models`, `app/controllers`, `app/views`, `config/database.php`, `README.md`) | ➡️ |
| 12 | Web Application Development | A. Complete CRUD — Product Manager (R) · B. Image Upload (R) · C. Dashboard Stats (B) | **HW12** Product app: categories + products CRUD, image upload, pagination, search — `product_app/` | ➡️ |

### Part 5 — Security & jQuery

| Week | Topic | In-class exercise → `week-NN/exercise/` | Homework → `week-NN/homework/` | Midterm |
|---|---|---|---|---|
| 13 | Cookies and Sessions | A. Login System (R) · B. Remember Me (R) · C. Role-Based Access Control (B) | **HW13** Auth for product app: register, login, logout, remember me, profile, change password — `product_app/` | ➡️ |
| 14 | Security Methods | A. Secure Login (R) · B. Secure File Upload (R) · C. Security Audit — `security_audit.md` (B) | **HW14** Hardening: CSRF, security headers, rate limiting — `product_app/` + `SECURITY_CHECKLIST.md` | ➡️ |
| 15 | jQuery and AJAX | A. Interactive UI with jQuery (R) · B. AJAX Product List (R) · C. Live Search with Debounce (B) | **HW15** AJAX CRUD, live search, JSON API — `product_app/` (`public/js/app.js`, `ApiController.php`) | ➡️ Final exam (120 min) |

### Capstone project (runs alongside, folder `project/`)

Campus Club Hub — milestones M1 (W3), M2 (W5), M3 (W7), M4 (W10), M5 (W12), M6 (W14), M7 + M8 (W16). Checklists: `project/milestones.md`; rubric: `project/rubric.md`. M1–M3 can be shown in the repo before the midterm but are **graded under the project component, not the midterm**.

### Midterm portfolio checklist (Weeks 1–7)

- [ ] Repo `INS3064-<StudentID>` exists (or the old repo is renamed and resubmitted)
- [ ] `week-01` … `week-07`, each with `exercise/`, `homework/` and an English `README.md`
- [ ] 7 exercises + 7 homework pushed with the exact file names from the sheets
- [ ] 14 OBS videos in the playlist `INS3064 - <StudentID> - <Full Name>`, correctly titled, Unlisted or Public
- [ ] Root `README.md` links table complete (code + video for every assignment)
- [ ] Repo URL and playlist URL entered in the class Google Sheet

---

## 6. Points the instructor should align in the course files

These differences were found while reviewing the repository. They do not change this guide but should be fixed so students see one rule:

| File | Current text | This guide |
|---|---|---|
| `exercises/session-NN/exercise.md` | "Submission: LMS", ZIP named `sessionNN_exercise.zip` | GitHub repo `week-NN/exercise/` + OBS video |
| `SYLLABUS.md`, `schedule.md` | Attendance 10% · Midterm 30% · Final 60% (or 10/30/20/40) | Midterm grade itself = 60% code + video, 40% midterm exam |
| `homework/session-08/homework.md` | "Midterm Exam: Session 9 (in-class)" | Midterm is in **Week 8** (as in `schedule.md`) |
| `homework/session-NN/homework.md` | Repository name "from the Telegram announcement"; video on YouTube **or Google Drive** | Repo `INS3064-<StudentID>`; video in the **YouTube playlist** |
