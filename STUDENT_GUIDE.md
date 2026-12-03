# INS3064 — Student Handbook (A to Z)

**Course:** INS3064 — Multimedia Design and Web Development (3 credits, 15 weeks)
**Stack:** PHP 8.2+, MySQL 8.0+, XAMPP, VS Code, Git/GitHub, OBS Studio, jQuery 3.7
**Lecturer:** MSc. Ta Chi Hieu — hieutc@tlu.edu.vn

This handbook is the **single document** you need for the whole course: how to set up your computer, how to create and organise your GitHub repository, every exercise and homework week by week, how to record your videos, how to submit, and how you are graded.

> **Important — language rule.** Everything you write for this course — READMEs, notes, code comments, commit messages, video titles and descriptions — must be in **English**.

> **Note —** Deadlines, the Google Sheet link and repository access settings are announced in the **class Telegram group**. If an announcement and this handbook disagree, the announcement wins. If an older exercise or homework sheet says "upload a ZIP to LMS" or "Google Drive", ignore that: **this handbook's submission rules replace them.**

---

## Contents

- [Part 0 — Quick start in 10 steps](#part-0--quick-start-in-10-steps)
- [Part 1 — Course at a glance](#part-1--course-at-a-glance)
- [Part 2 — Set up your tools](#part-2--set-up-your-tools)
- [Part 3 — Create your repository `INS3064-<StudentID>`](#part-3--create-your-repository-ins3064-studentid)
- [Part 4 — Folder structure and README templates](#part-4--folder-structure-and-readme-templates)
- [Part 5 — Your weekly routine](#part-5--your-weekly-routine)
- [Part 6 — Record with OBS and build your YouTube playlist](#part-6--record-with-obs-and-build-your-youtube-playlist)
- [Part 7 — How to submit](#part-7--how-to-submit)
- [Part 8 — Grading](#part-8--grading)
- [Part 9 — Exams](#part-9--exams)
- [Part 10 — Capstone project: Campus Club Hub](#part-10--capstone-project-campus-club-hub)
- [Part 11 — Assignments week by week](#part-11--assignments-week-by-week)
- [Part 12 — FAQ and troubleshooting](#part-12--faq-and-troubleshooting)
- [Part 13 — Final checklists](#part-13--final-checklists)

---

# Part 0 — Quick start in 10 steps

1. Install **XAMPP, VS Code, Git and OBS Studio** ([Part 2](#part-2--set-up-your-tools)).
2. Create a GitHub account (if you do not have one) and a YouTube channel.
3. Create the repository **`INS3064-<StudentID>`** — or rename your existing course repository to that name ([Part 3](#part-3--create-your-repository-ins3064-studentid)).
4. Clone it into `C:\xampp\htdocs\` and create the folders `week-01` … `week-15` ([Part 4](#part-4--folder-structure-and-readme-templates)).
5. Create the YouTube playlist **`INS3064 - <StudentID> - <Full Name>`** (Unlisted or Public).
6. Each week: do the **in-class exercise** → `week-NN/exercise/`, then the **homework** → `week-NN/homework/` ([Part 11](#part-11--assignments-week-by-week)).
7. Write an English `README.md` in each assignment folder.
8. Record **one OBS video per assignment** and add it to your playlist ([Part 6](#part-6--record-with-obs-and-build-your-youtube-playlist)).
9. Push to GitHub and put every video link in the root `README.md`.
10. Enter your **repository URL** and **playlist URL** in the class Google Sheet ([Part 7](#part-7--how-to-submit)).

---

# Part 1 — Course at a glance

| Week | Topic | Graded work you hand in | Counts toward |
|---|---|---|---|
| 01 | Introduction to PHP | Exercise 01 + Homework 01 (`portfolio.php`) | Midterm portfolio |
| 02 | Programming with PHP | Exercise 02 + Homework 02 (`grade_calculator.php`) | Midterm portfolio |
| 03 | Dynamic Websites and Forms | Exercise 03 + Homework 03 (`register.php`, `survey.php`, `summary.php`) · Project M1 | Midterm portfolio · Project |
| 04 | Introduction to MySQL | Exercise 04 + Homework 04 (`university_db.sql`) | Midterm portfolio |
| 05 | Introduction to SQL | Exercise 05 + Homework 05 (`university_queries.sql`) · Project M2 | Midterm portfolio · Project |
| 06 | Database Design | Exercise 06 + Homework 06 (`bookstore_erd.md`, `bookstore_db.sql`) | Midterm portfolio |
| 07 | Advanced SQL | Exercise 07 + Homework 07 (`bookstore_queries.sql`) · Project M3 | Midterm portfolio · Project |
| **08** | **Review & Midterm Exam** | **Midterm exam (90 min)** | **Midterm exam** |
| 09 | Error Handling and Debugging | Exercise 09 + Homework 09 (`calculator.php`) | End-of-course |
| 10 | PHP with MySQL | Exercise 10 + Homework 10 (`contact_manager/`) · Project M4 | End-of-course · Project |
| 11 | Programming Techniques | Exercise 11 + Homework 11 (`contact_manager/` in MVC) | End-of-course |
| 12 | Web Application Development | Exercise 12 + Homework 12 (`product_app/`) · Project M5 | End-of-course · Project |
| 13 | Cookies and Sessions | Exercise 13 + Homework 13 (`product_app/` + auth) | End-of-course |
| 14 | Security Methods | Exercise 14 + Homework 14 (`product_app/` + `SECURITY_CHECKLIST.md`) · Project M6 | End-of-course · Project |
| 15 | jQuery and AJAX | Exercise 15 + Homework 15 (`product_app/` + AJAX) · **Final exam (120 min)** | End-of-course |
| 16 | — | Project M7 + M8 and defence | Project |

**Rhythm:** Exercise `NN` is done in class in Week `NN`; Homework `NN` is set at the end of that class. **Both are due Sunday 23:59 of Week `NN+1`**, unless the instructor announces another date.

---

# Part 2 — Set up your tools

| Tool | Why | Install & verify |
|---|---|---|
| **XAMPP** (PHP 8.2+, MySQL/MariaDB, Apache) | Runs your PHP pages and databases locally | Install from apachefriends.org to `C:\xampp`. Open the XAMPP Control Panel → **Start** Apache and MySQL. Open http://localhost/dashboard and http://localhost/phpmyadmin — both must load. |
| **VS Code** | Code editor | Install from code.visualstudio.com. Recommended extensions: *PHP Intelephense*, *MySQL* (optional), *EditorConfig*. |
| **Git** | Version control | Install from git-scm.com. Then run in a terminal: `git --version`, `git config --global user.name "Your Name"`, `git config --global user.email "you@example.com"` (use the email of your GitHub account). |
| **GitHub account** | Hosts your repository | Sign up at github.com. Use a professional username. |
| **OBS Studio** | Records your demo videos | Install from obsproject.com. Setup in [Part 6](#part-6--record-with-obs-and-build-your-youtube-playlist). |
| **YouTube channel** | Hosts your video playlist | Sign in to youtube.com with a Google account → *Create a channel*. |

**Check PHP works:** create `C:\xampp\htdocs\test.php` containing `<?php phpinfo();` and open http://localhost/test.php. You should see the PHP information page. Delete the file afterwards.

**Common problem:** Apache will not start because port 80 is used (Skype, IIS, another server). In XAMPP → Apache → *Config* → `httpd.conf`, change `Listen 80` to `Listen 8080`, then use `http://localhost:8080/...`.

---

# Part 3 — Create your repository `INS3064-<StudentID>`

One repository for the whole course. Name: **`INS3064-<StudentID>`**, for example `INS3064-22070123`. (The course code is "INS3064 - Student ID"; GitHub does not allow spaces, so use a hyphen.)

## 3.1 You do not have a repository yet

1. On GitHub: **New repository** → name `INS3064-<StudentID>` → visibility as announced on Telegram → tick *Add a README file* → **Create**.
2. Clone it into the XAMPP web root:

   ```bash
   cd C:\xampp\htdocs
   git clone https://github.com/<your-username>/INS3064-<StudentID>.git
   cd INS3064-<StudentID>
   ```

3. Create the folder structure from [Part 4](#part-4--folder-structure-and-readme-templates), add the `.gitignore`, then:

   ```bash
   git add .
   git commit -m "Set up course repository structure"
   git push
   ```

4. If the repository is private, add the instructor as a collaborator: *Settings → Collaborators → Add people* (use the GitHub username announced on Telegram).

## 3.2 You already have a repository for this course

Do **not** start over and do not delete history.

1. On GitHub: open the repository → *Settings → General → Repository name* → rename to `INS3064-<StudentID>`. GitHub keeps a redirect from the old URL.
2. Update your local copy: `git remote set-url origin https://github.com/<your-username>/INS3064-<StudentID>.git`
3. Move your existing work into the `week-NN/exercise/` and `week-NN/homework/` folders (use `git mv` so history is kept).
4. In the root `README.md`, fill in **"Previous repository name"**.
5. Push, then **submit the repository link again** in the Google Sheet.

## 3.3 Repository rules

- Commit regularly, at least once per assignment, with English messages: `Week 03: add register.php with server-side validation`.
- Never commit: videos, ZIP files, `vendor/`, `node_modules/`, real passwords or API keys.
- Do not rewrite or force-push history after a deadline.

---

# Part 4 — Folder structure and README templates

```
INS3064-<StudentID>/
├── README.md                     # Student info + links table (code + video for every assignment)
├── .gitignore
├── week-01/
│   ├── README.md                 # Week summary in English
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
│   ├── exercise/                 # bmi.php, multiplication.php, primes.php
│   └── homework/                 # grade_calculator.php
├── ...
├── week-08/
│   └── README.md                 # Review notes (exercise folder optional)
├── week-09/ … week-15/
└── project/
    └── club-hub/                 # Capstone project (Part 10)
```

**Naming rules**

- Week folders: `week-01` … `week-15` (two digits, lowercase).
- Use the **exact file names** given in each assignment (Part 11).
- Weeks 10–15 extend the same application (`contact_manager/`, then `product_app/`). **Copy the previous week's version into the new week's `homework/` folder and continue there**, so every week can be graded on its own. Never overwrite an earlier week.
- SQL files (Weeks 4–7) must run from top to bottom in phpMyAdmin (*SQL* tab or *Import*) without errors. Start them with `DROP DATABASE IF EXISTS ...; CREATE DATABASE ...; USE ...;`.
- Run your pages at `http://localhost/INS3064-<StudentID>/week-NN/exercise/...` or `.../week-NN/homework/...`.

## 4.1 `.gitignore`

```gitignore
# OS / editor
.DS_Store
Thumbs.db
.vscode/
.idea/

# Dependencies
vendor/
node_modules/

# Media and archives (videos go to YouTube, not Git)
*.mp4
*.mkv
*.mov
*.zip
*.rar

# Logs and local secrets
*.log
.env
```

## 4.2 Root `README.md` template

```markdown
# INS3064 — <Full Name> (<StudentID>)

- Class: <class code>
- GitHub: https://github.com/<username>/INS3064-<StudentID>
- YouTube playlist: <playlist URL>
- Previous repository name: <old name, or "none">

## Submissions

| Week | Assignment | Code | Video |
|---|---|---|---|
| 01 | Exercise 01 — Introduction to PHP | [week-01/exercise](week-01/exercise) | <YouTube URL> |
| 01 | Homework 01 — Portfolio | [week-01/homework](week-01/homework) | <YouTube URL> |
| 02 | Exercise 02 — Programming with PHP | [week-02/exercise](week-02/exercise) | <YouTube URL> |
| 02 | Homework 02 — Grade Calculator | [week-02/homework](week-02/homework) | <YouTube URL> |
| ... | ... | ... | ... |
```

## 4.3 Assignment `README.md` template (every `exercise/` and `homework/` folder)

```markdown
# Week 01 — Homework 01: Personal Portfolio

## Task
One or two sentences describing what the assignment asks for.

## Files
| File | Purpose |
|---|---|
| `portfolio.php` | Portfolio page with PHP variables and a dynamic date |

## How to run
1. Start Apache (and MySQL if needed) in XAMPP.
2. Open http://localhost/INS3064-<StudentID>/week-01/homework/portfolio.php

## What I built
- ...

## What I learned
- ...

## Problems and how I solved them
- ...

## Demo video
<YouTube URL>
```

The week-level `week-NN/README.md` is a short summary: the topic, links to the two assignment folders and their two videos, and three key things you learned that week.

---

# Part 5 — Your weekly routine

| When | What you do |
|---|---|
| **Before class** | Read the week's ebook chapter (listed in Part 11). Pull your repo: `git pull`. |
| **In class** | Do the in-class exercise (A and B required, C bonus) in `week-NN/exercise/`. Test every file in the browser. Commit and push. |
| **After class** | Do Homework `NN` in `week-NN/homework/`. Follow the functional and technical requirements and the rubric. |
| **Before recording** | Write both `README.md` files. Run everything once more with no errors. |
| **Record** | One OBS video for the exercise (1–3 min) and one for the homework (1–2 min). Upload to the playlist. |
| **Submit** | Add the video links to the READMEs, push, check the Google Sheet row. **Deadline: Sunday 23:59 of Week `NN+1`.** |

---

# Part 6 — Record with OBS and build your YouTube playlist

**Code without a video is not complete.** The video proves the code runs on your machine and that you understand it.

## 6.1 OBS setup (once)

1. Open OBS → *Settings → Video*: Base and Output resolution **1920×1080** (or 1280×720), FPS **30**.
2. *Settings → Output*: Recording format **MP4** (or MKV, then *File → Remux Recordings* to MP4); Encoder: hardware (NVENC/QuickSync/AMF) if available, otherwise x264.
3. *Settings → Audio*: select your microphone as *Mic/Auxiliary Audio*. Speak and check that the mic meter moves.
4. In *Sources*, click **+** → **Display Capture** (whole screen) or **Window Capture** (browser + VS Code). Webcam (*Video Capture Device*) is optional.
5. Set VS Code and browser zoom to about **125–150%** so code is readable in the video.
6. Make a 10-second test recording and watch it before recording for real.

## 6.2 What every video must show

1. **Intro (5 s):** "INS3064, Week NN, Homework NN, my name, my student ID."
2. **Demo:** the page running at `http://localhost/INS3064-<StudentID>/week-NN/...` (or the SQL running in phpMyAdmin) with **no errors or warnings**. Show valid **and** invalid input where the task has validation.
3. **Code walkthrough:** open the main file(s) in VS Code and explain the key parts in your own words.
4. **Checklist:** every item in the assignment's *Video Checklist — What to Show* (homework) or Exercises A, B (and C if done).

Length: **homework 1–2 minutes**, **exercise 1–3 minutes**. English narration is preferred.

## 6.3 YouTube upload and playlist

1. Create **one playlist**: **`INS3064 - <StudentID> - <Full Name>`**, visibility **Unlisted** or **Public** (never Private).
2. Upload each video with visibility Unlisted or Public. *Made for kids:* No.
3. **Title format:**
   - `INS3064 | W01 | Exercise | Introduction to PHP | <StudentID>`
   - `INS3064 | W01 | Homework 01 | Portfolio | <StudentID>`
4. **Description:** the GitHub link to the assignment folder, e.g. `https://github.com/<username>/INS3064-<StudentID>/tree/main/week-01/homework`.
5. Add the video to the playlist and keep the playlist ordered by week.
6. Open the video link in a private / incognito window to confirm it plays while signed out.

---

# Part 7 — How to submit

Every graded assignment is submitted the same way — **GitHub + YouTube + Google Sheet**. No ZIP files, no LMS upload.

1. **Code:** pushed to `INS3064-<StudentID>` in the correct `week-NN/exercise/` or `week-NN/homework/` folder, with the exact file names.
2. **README:** the assignment folder has an English `README.md` (template 4.3) containing the video link.
3. **Video:** in your playlist, correct title, viewable while signed out.
4. **Root README:** the links table has a row for the assignment (code link + video link).
5. **Google Sheet:** your row contains your **repository URL** and **playlist URL**. You enter them once and keep them up to date; if you renamed your repository, enter the new URL again.

**Deadlines**

| Work | Deadline |
|---|---|
| Exercise `NN` and Homework `NN` | Sunday 23:59 of Week `NN+1` |
| Late hand-in (grace day) | Monday 23:59 after the deadline, **−20%** of the earned mark |
| After the grace day | Not marked (0) |
| Project milestones M1–M6 | Same rule: one grace day at −20% |
| Final project ZIP (M7 + M8) | Week 16, Sunday 23:59; −10% per day late, up to 3 days, then 0 |

The grader looks at the **last commit before the deadline**. Commits after the deadline are treated as late.

If illness or another documented reason stops you, contact the lecturer **before** the deadline.

---

# Part 8 — Grading

## 8.1 Midterm grade = 60% portfolio + 40% midterm exam

**Midterm = 0.40 × Code + 0.20 × Video + 0.40 × (Exam ÷ 10)**

| Component | Weight | What is graded |
|---|---|---|
| **Code** (GitHub repository) | **40%** | Weeks 1–7: 7 in-class exercises + 7 homework |
| **Video** (YouTube playlist) | **20%** | One OBS video per graded assignment, Weeks 1–7 (14 videos) |
| **Midterm exam** (Week 8) | **40%** | Marked out of 100, divided by 10 |
| **Total** | **100%** | = your midterm grade (10-point scale) |

## 8.2 Code rubric (10 points)

| Criterion | Points | Full marks when |
|---|---|---|
| Assignment correctness | 6.0 | Average of the 14 assignment marks (each marked out of 10 on its own rubric in Part 11) × 0.6 |
| Repository & structure | 1.5 | Repo named `INS3064-<StudentID>`; `week-NN/exercise` and `week-NN/homework` folders; exact file names; `.gitignore`; regular commits with English messages |
| English documentation | 1.5 | Root README with complete links table; a README in every assignment folder; code comments in English |
| Code quality | 1.0 | Consistent indentation, meaningful names, no dead code, user input escaped with `htmlspecialchars()` when echoed, SQL files run cleanly top to bottom |
| **Total** | **10** | |

## 8.3 Video rubric (10 points)

Each video is scored, then the scores are averaged.

| Criterion | Points | Full marks when |
|---|---|---|
| Checklist coverage | 4.0 | Every item of the Video Checklist (homework) or Exercises A/B/C is shown |
| Working demo | 2.0 | Runs on localhost / phpMyAdmin with no errors or warnings |
| Explanation | 2.0 | You explain the key code in your own words, not just scroll |
| Recording quality | 1.0 | OBS capture, readable code, clear audio, within the time limit |
| Playlist & title | 1.0 | In the correct playlist, correct title format, link in README, viewable while signed out |
| **Total** | **10** | |

## 8.4 Deductions

| Situation | Effect |
|---|---|
| Code pushed but **no video** | Video score for that assignment = 0, and its code mark is capped at 50% |
| Video but **code missing** from the repo | Code mark for that assignment = 0 |
| Notes / READMEs not in English | English documentation criterion = 0 |
| Late within the grace day | −20% of the earned mark |
| After the grace day | 0 for that assignment |
| Copied work, or you cannot explain your own code when asked | 0 for the assignment; the lecturer may call you for an oral check |

## 8.5 Worked example

Code 8.0, Video 7.5, Exam 72/100 → `0.40 × 8.0 + 0.20 × 7.5 + 0.40 × 7.2 = 3.20 + 1.50 + 2.88 = 7.58` → **Midterm 7.6**.

## 8.6 After the midterm

Weeks 9–15 follow exactly the same repository, folder, README and video rules. They are graded under the end-of-course components (homework/participation, final exam and capstone project) as announced by the lecturer.

---

# Part 9 — Exams

## 9.1 Midterm exam — Week 8

| Detail | Information |
|---|---|
| When | **Week 8**, in class |
| Duration | 90 minutes |
| Coverage | Weeks 1–7: PHP basics, control flow, functions, arrays, forms, MySQL, SQL, database design, joins and aggregates |
| Total | 100 points → divided by 10 → **40% of the midterm grade** |
| Part A | Multiple choice — 20 questions × 1 point = 20 |
| Part B | Short answer — 5 × 4 points = 20 (e.g. `==` vs `===`, GET vs POST, 1NF/2NF/3NF, primary vs foreign key, prepared statements) |
| Part C | Practical — 3 tasks × 20 points = 60: a PHP registration form with validation, five SQL queries (JOIN, GROUP BY/HAVING, subquery), a small database design with `CREATE TABLE` + `INSERT` + queries |
| Materials | No internet, no AI assistants, no messaging. Whether notes are allowed will be confirmed by the lecturer — **prepare as if closed book**. |

Prepare with the Week 8 study guide and review exercise (Part 11, Week 08), and redo Homework 1–7.

## 9.2 Final exam — Week 15

Practical, 120 minutes, no internet, covers the whole course with emphasis on Weeks 9–15 (PDO, CRUD, sessions, security, jQuery/AJAX).

---

# Part 10 — Capstone project: Campus Club Hub

A PHP + MySQL web application where students browse club events and register, and a club officer manages events in an admin area. You build it gradually in `project/club-hub/` in your repository. Full specification: `project/spec.md`; checklists: `project/milestones.md`; rubric: `project/rubric.md`.

| Milestone | Due | Content | Points |
|---|---|---|---|
| M1 | Week 3 | Project folder, first PHP pages, shared header and footer via `include` | 4 |
| M2 | Week 5 | `club_hub` database created, tables populated with seed data | 4 |
| M3 | Week 7 | ERD, normalised `sql/schema.sql`, one join query and one aggregate query | 4 |
| M4 | Week 10 | `events.php` and `event-detail.php` read live data through PDO | 5 |
| M5 | Week 12 | Admin CRUD for events, with validation and POST-redirect-GET | 6 |
| M6 | Week 14 | Register, login, logout, guarded admin pages, hashed passwords, CSRF tokens | 6 |
| M7 | Week 16 | jQuery live search plus responsive polish | 5 |
| M8 | Week 16 | Final validation pass, `README.md`, ZIP submission, defence | 6 |

Project structure (all pages flat at the project root):

```
club-hub/
├── index.php, events.php, event-detail.php
├── register.php, login.php, logout.php, profile.php
├── admin-dashboard.php, admin-event-form.php, admin-event-delete.php, admin-members.php
├── search-events.php          # JSON endpoint for the jQuery live search
├── README.md
├── includes/  (db.php, auth.php, functions.php, header.php, footer.php)
├── css/style.css
├── js/main.js
├── sql/  (schema.sql, seed.sql)
└── uploads/
```

The project milestones are graded under the **project component**, not the midterm portfolio.

---

# Part 11 — Assignments week by week

Each week below contains the **complete task text** for the in-class exercise and the homework: objectives, step-by-step instructions, requirements, deliverables, rubric and video checklist. Starter code and expected output screenshots are in the full sheets listed in each week's table.

**Legend:** (Required) = must do · (Challenge/Bonus) = extra credit · ✅ = counts toward the midterm portfolio.

| Week | In-class exercise (A · B · C) | Homework |
|---|---|---|
| 01 | Hello, PHP! · Personal Info Page · Time-based Greeting | Personal portfolio — `portfolio.php` ✅ |
| 02 | BMI Calculator · Multiplication Table · Prime Numbers | Grade calculator — `grade_calculator.php` ✅ |
| 03 | Contact Form · Calculator Form · Login Form | Registration + survey — `register.php`, `survey.php`, `summary.php` ✅ |
| 04 | Student DB · Product DB · Library DB | University database — `university_db.sql` ✅ |
| 05 | Basic CRUD · Advanced Queries · Reporting | 10 university queries — `university_queries.sql` ✅ |
| 06 | Blog DB Design · E-commerce DB Design · Normalize This | Bookstore ERD + schema — `bookstore_erd.md`, `bookstore_db.sql` ✅ |
| 07 | JOIN Queries · Aggregate Reporting · Complex Queries | 10 bookstore queries — `bookstore_queries.sql` ✅ |
| 08 | Registration Form · SQL Review · Course DB Design (optional) | Study guide — no submission · **Midterm exam** |
| 09 | Safe Form Processing · Custom Exceptions · Error Logger | Calculator with exceptions and logging — `calculator.php` |
| 10 | Connect & Read · Full CRUD · Pagination & Search | Contact Manager (PDO CRUD) — `contact_manager/` |
| 11 | Product Model Class · MVC Mini Project · Interface & Abstract Class | Contact Manager in MVC — `contact_manager/` |
| 12 | Complete CRUD · Image Upload · Dashboard Stats | Product app — `product_app/` |
| 13 | Login System · Remember Me · Role-Based Access | Product app + authentication — `product_app/` |
| 14 | Secure Login · Secure File Upload · Security Audit | Product app hardening — `product_app/`, `SECURITY_CHECKLIST.md` |
| 15 | jQuery UI · AJAX Product List · Live Search with Debounce | Product app + AJAX — `product_app/` |

---

## Week 01 — Introduction to PHP

✅ Counts toward the **midterm portfolio** (code + video).

| Item | Details |
|---|---|
| Read before class | `ebook/01-introduction-to-php.md` |
| In-class exercise | Save to `week-01/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session01_exercise.php`) |
| Homework | Save to `week-01/homework/` — `portfolio.php` |
| Deadline | Exercise 01 and Homework 01: **Sunday 23:59 of Week 2** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W01 \| Exercise \| ...` and `INS3064 \| W01 \| Homework 01 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-01/exercise.md` · `homework/session-01/homework.md` |

### 01.1 In-class exercise → `week-01/exercise/`

#### Learning Objectives
- Understand what PHP is and how it runs on a web server
- Install and verify XAMPP (Apache + PHP) on your machine
- Write basic PHP scripts using `echo`, `print`, and comments
- Embed PHP code inside an HTML page

---

#### Exercise A: "Hello, PHP!" (Required)

##### Task Description
Create your very first PHP file and practice the two output statements (`echo` and `print`), as well as single-line and multi-line comments.

##### Step-by-Step Instructions
1. Open your text editor (VS Code, Notepad++, etc.).
2. Create a new file named **`hello.php`**.
3. Start with the PHP opening tag `<?php` and end with `?>`.
4. Use `echo` to output: **"Hello, World! This is my first PHP program."**
5. On a new line, use `print` to output: **"PHP is fun!"**
6. Add a **single-line comment** above each output statement explaining what it does.
7. Add a **multi-line comment** at the top of the file with your name, student ID, and the date.
8. Save the file inside `C:\xampp\htdocs\INS3064-<StudentID>\week-01\exercise\`.
9. Open your browser and navigate to `http://localhost/INS3064-<StudentID>/week-01/exercise/hello.php`.
10. Verify that you see the expected output.

##### Self-Check
- [ ] File is saved as `hello.php` inside the correct folder
- [ ] `echo` outputs text successfully
- [ ] `print` outputs text successfully
- [ ] At least one single-line comment (`//`) exists
- [ ] A multi-line comment (`/* */`) with your info exists at the top
- [ ] Page loads without errors at `http://localhost/INS3064-<StudentID>/week-01/exercise/hello.php`

---

#### Exercise B: "Personal Info Page" (Required)

##### Task Description
Create an HTML page that embeds PHP to display your personal information — name, age, hobbies, and the current date/time — demonstrating how PHP and HTML work together.

##### Step-by-Step Instructions
1. Create a new file named **`personal.php`**.
2. Write a complete HTML5 document with `<!DOCTYPE html>`, `<html>`, `<head>`, and `<body>`.
3. Inside `<head>`, set the page title to **"My Personal Info"** and add basic CSS styling.
4. Inside `<body>`, create an HTML heading and a section for personal info.
5. Use PHP variables to store your **name**, **age**, and an **array of hobbies**.
6. Embed PHP blocks inside the HTML to display each variable.
7. Use PHP's `date()` function to display the **current date** and **current time**.
8. Loop through the hobbies array using `foreach` to display them as an unordered list (`<ul>/<li>`).
9. Save the file and test it in the browser.

##### Self-Check
- [ ] Page is a valid HTML5 document
- [ ] PHP variables (`$name`, `$age`, `$hobbies`) are used to store data
- [ ] Each variable is displayed using `<?php echo ...; ?>`
- [ ] `foreach` loop correctly renders hobbies as `<li>` items
- [ ] `date()` function displays the current date and time
- [ ] Page renders without errors in the browser

---

#### Exercise C: "Time-based Greeting" (Challenge / Bonus)

##### Task Description
Build a page that greets the visitor with a different message depending on the **current hour** of the day. This exercise practices `if`/`elseif`/`else` control structures and the `date()` function.

##### Step-by-Step Instructions
1. Create a new file named **`greeting.php`**.
2. Use `date("G")` to get the current hour in **24-hour format** (0–23).
3. Implement the following logic:
   - **5:00 – 11:59** → "Good Morning! ☀️"
   - **12:00 – 17:59** → "Good Afternoon! 🌤️"
   - **18:00 – 21:59** → "Good Evening! 🌅"
   - **22:00 – 4:59** → "Good Night! 🌙"
4. Display the greeting inside a styled HTML page.
5. Also display the **current hour** so the student can verify the logic is correct.
6. *(Bonus)*: Change the **background color** of the page based on the time of day (yellow for morning, orange for afternoon, purple for evening, dark blue for night).

##### Self-Check
- [ ] `date("G")` is used to get the current hour
- [ ] `if`/`elseif`/`else` correctly handles all four time periods
- [ ] The greeting changes depending on the time of day
- [ ] The current hour is displayed for verification
- [ ] *(Bonus)* Background color changes based on time of day
- [ ] Page loads without errors in the browser

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and runs without errors | 4 | ☐ |
| **Exercise B** submitted and runs without errors | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Exercise A & B: Full marks if file loads, displays expected output, and uses required PHP features
- Exercise C: Bonus points for attempting the challenge
- Deduct 2 pts if file does not run (syntax errors, wrong file name)
- Deduct 1 pt if output is incomplete or missing key requirements

### 01.2 Homework 01 → `week-01/homework/`

#### Overview

In this assignment you will create a **personal portfolio page** using PHP embedded in HTML. This is your first hands-on exercise with PHP — you will practice embedding PHP code inside HTML, using variables, the `echo` construct, and the built-in `date()` function. The result should be a single, self-contained PHP page that introduces who you are to the world.

#### Requirements

##### Functional Requirements

- Display your **personal information**: full name, student ID, a short bio (2–3 sentences), and a profile photo placeholder.
- Display your **education history** (at least 2 entries — e.g., high school, university).
- Display a list of **technical skills** (at least 4) with a simple self-assessed proficiency level (e.g., Beginner / Intermediate / Advanced).
- Display your **hobbies / interests** (at least 3).
- Include a **"Last updated"** timestamp at the bottom of the page generated dynamically using PHP's `date()` function (format: `d M Y, H:i`).
- Use **PHP variables** to store all personal data and **`echo`** (or `<?= ?>` shorthand) to output them into the HTML.

##### Technical Requirements

- Deliver a **single file** named `portfolio.php`.
- The page must be valid HTML5 with a proper `<!DOCTYPE html>` declaration.
- Include **inline or embedded CSS** (inside a `<style>` block) to style the page — at minimum: a readable font, colored headings, card-style sections, and a consistent color scheme.
- Use **PHP string concatenation** or **variable interpolation** in at least two places.
- The page must render correctly when served by a local PHP server (e.g., `php -S localhost:8000`).
- No external CSS frameworks (Bootstrap, Tailwind, etc.) — write your own CSS.

#### Deliverables

| File | Description |
|------|-------------|
| `portfolio.php` | Single PHP file containing HTML structure, embedded PHP for dynamic content, and embedded CSS styling. |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| **Functionality** | 40% | All required sections are present, PHP variables are used for data, `date()` outputs a dynamic timestamp, and the page renders without errors. |
| **Code Quality** | 30% | Clean, well-indented code; meaningful variable names; proper PHP opening/closing tags; comments explaining major sections. |
| **Design & Styling** | 15% | Visually appealing layout with consistent colors, readable typography, and well-spaced card sections. |
| **Creativity** | 15% | Personal touches such as custom color themes, icons (using emoji or Unicode), a creative layout, or additional sections beyond the minimum. |

#### Tips

- Start by writing the HTML skeleton first, then add PHP variables one section at a time.
- Use `<?php echo $variable; ?>` or the shorthand `<?= $variable ?>` to output PHP values inside HTML.
- Test frequently: run `php -S localhost:8000` in your project folder and view the page in a browser.
- Keep all data in PHP variables at the top of the file — this makes the code easier to read and modify.
- Example of `date()` usage:
  ```php
  <p>Last updated: <?= date('d M Y, H:i') ?></p>
  ```
- Use semantic HTML elements (`<header>`, `<main>`, `<section>`, `<footer>`) for better structure.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your `portfolio.php` running at `http://localhost/...` with no errors.
- Which PHP variables feed your name, student ID, bio, and skills into the page.
- Your education history (at least 2 entries) and skills (at least 4) rendering from those variables.
- The dynamic `date()` "Last updated" timestamp at the bottom of the page and the format you used.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 02 — Programming with PHP

✅ Counts toward the **midterm portfolio** (code + video).

| Item | Details |
|---|---|
| Read before class | `ebook/02-programming-with-php.md` |
| In-class exercise | Save to `week-02/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session02_exercise.php`) |
| Homework | Save to `week-02/homework/` — `grade_calculator.php` |
| Deadline | Exercise 02 and Homework 02: **Sunday 23:59 of Week 3** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W02 \| Exercise \| ...` and `INS3064 \| W02 \| Homework 02 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-02/exercise.md` · `homework/session-02/homework.md` |

### 02.1 In-class exercise → `week-02/exercise/`

#### Learning Objectives
- Declare variables and use PHP's data types (string, integer, float, array)
- Apply arithmetic, comparison, and logical operators
- Use control structures (`if`/`elseif`/`else`, `switch`)
- Write `for`, `while`, and `foreach` loops
- Define and call custom functions

---

#### Exercise A: "BMI Calculator" (Required)

##### Task Description
Write a PHP script that calculates the **Body Mass Index (BMI)** from given height and weight values, then classifies the result using `if`/`elseif`/`else`. This exercise practices variables, arithmetic operators, and conditional logic.

**BMI Formula:** `BMI = weight (kg) / (height (m))²`

**Classification:**
| BMI Range         | Category       |
|-------------------|----------------|
| < 18.5            | Underweight    |
| 18.5 – 24.9      | Normal weight  |
| 25.0 – 29.9      | Overweight     |
| ≥ 30.0            | Obese          |

##### Step-by-Step Instructions
1. Create a new file named **`bmi.php`**.
2. Declare two variables: `$height` (in meters) and `$weight` (in kilograms).
3. Calculate BMI using the formula and store it in `$bmi`.
4. Use `round($bmi, 2)` to round the result to 2 decimal places.
5. Use `if`/`elseif`/`else` to determine the BMI category.
6. Display the height, weight, calculated BMI, and the category.
7. *(Bonus)*: Test with at least 3 different height/weight combinations.

##### Self-Check
- [ ] `$height` and `$weight` variables are declared
- [ ] BMI is calculated correctly using the formula
- [ ] `if`/`elseif`/`else` classifies all four categories
- [ ] Output includes height, weight, BMI value, and category
- [ ] *(Bonus)* Test cases table displays multiple results
- [ ] Page loads without errors

---

#### Exercise B: "Multiplication Table" (Required)

##### Task Description
Generate a **multiplication table from 2 to 9** using nested `for` loops and display it as an HTML `<table>`. This exercise practices loops, string concatenation, and HTML generation with PHP.

##### Step-by-Step Instructions
1. Create a new file named **`multiplication.php`**.
2. Set a variable `$max` to `9` (the table goes from 2 to `$max`).
3. Use **nested `for` loops**: the outer loop iterates over rows (multipliers 1–10), the inner loop iterates over columns (factors 2–9).
4. Generate an HTML `<table>` where each cell shows `row × col = result`.
5. Add a header row showing the column factors (2, 3, 4, …, 9).
6. Style the table with alternating row colors for readability.
7. *(Bonus)*: Highlight cells where the result is a **multiple of 10** or equals **perfect squares**.

##### Self-Check
- [ ] Nested `for` loops generate the full table
- [ ] Header row shows factors 2 through 9
- [ ] Each cell displays the correct multiplication result
- [ ] Table has proper borders and alternating row colors
- [ ] *(Bonus)* Special cells are highlighted

---

#### Exercise C: "Prime Numbers" (Challenge / Bonus)

##### Task Description
Write a reusable **`isPrime()` function** that checks whether a given number is prime, then use it to print all **prime numbers from 1 to 100**. This exercise practices functions, nested loops, and the modulo operator.

##### Step-by-Step Instructions
1. Create a new file named **`primes.php`**.
2. Define a function `isPrime($n)` that:
   - Returns `false` if `$n < 2`
   - Returns `false` if `$n` is divisible by any number from 2 to `sqrt($n)`
   - Returns `true` otherwise
3. Use a `for` loop from 1 to 100 to call `isPrime()` for each number.
4. Display prime numbers in a grid layout (5 columns).
5. Also display the **total count** of primes found.
6. *(Bonus)*: Highlight **twin primes** (pairs of primes that differ by 2, e.g., 3 & 5, 11 & 13).

##### Self-Check
- [ ] `isPrime()` function is defined and returns correct results
- [ ] Numbers less than 2 return `false`
- [ ] Loop correctly iterates from 1 to 100
- [ ] 25 prime numbers are found and displayed
- [ ] Grid layout shows 5 primes per row
- [ ] *(Bonus)* Twin primes are highlighted in red

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and runs without errors | 4 | ☐ |
| **Exercise B** submitted and runs without errors | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if file loads, displays expected output, and uses required PHP features
- Deduct 2 pts if file does not run (syntax errors, wrong file name)
- Deduct 1 pt if output is incomplete or missing key requirements

### 02.2 Homework 02 → `week-02/homework/`

#### Overview

In this assignment you will build a **Student Grade Calculator** that demonstrates your understanding of PHP programming fundamentals: variables, arrays, control structures (`if/else`, `foreach`, `for`), functions, and string formatting. Your program will process student score data, compute statistics, assign letter grades, and display the results in a formatted HTML table.

#### Requirements

##### Functional Requirements

- Define a PHP **array** containing at least **5 students**. Each student is an associative array with:
  - `name` (string) — the student's full name.
  - `scores` (indexed array) — at least **4 test scores** per student (numeric, 0–100 scale).
- For each student, **calculate**:
  - **Average score** (rounded to 1 decimal place).
  - **Highest score**.
  - **Lowest score**.
  - **Letter grade** assigned according to this scale:
    - A: 90–100
    - B: 80–89
    - C: 70–79
    - D: 60–69
    - F: below 60
- **Sort** the student results by average score in **descending order** (highest average first).
- Display the final results in an **HTML table** with columns: `Rank`, `Name`, `Scores`, `Average`, `Highest`, `Lowest`, `Grade`.
- Color-code the letter grade in the table (e.g., green for A, red for F).

##### Technical Requirements

- Deliver a **single file** named `grade_calculator.php`.
- Write at least **2 custom functions** (e.g., `calculateAverage($scores)`, `assignGrade($average)`).
- Use **control structures**: `if/elseif/else`, `foreach`, and at least one `for` loop.
- Use both **indexed arrays** and **associative arrays**.
- Handle **edge cases**: a student with all identical scores, a student with a score of 0, a student with a perfect 100 on all tests.
- The page must be valid HTML5 and render without errors.

#### Deliverables

| File | Description |
|------|-------------|
| `grade_calculator.php` | Single PHP file containing all logic, data, and HTML output. |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| **Correctness** | 40% | Average, highest, lowest, and letter grade are calculated correctly for every student; sorting is correct; all edge cases produce valid results. |
| **Code Structure** | 30% | Clean use of functions, meaningful variable names, proper indentation, comments explaining logic, well-organized code flow. |
| **Edge Case Handling** | 15% | Program handles scores of 0, scores of 100, identical scores, and boundary values (e.g., average of exactly 90 → A) without errors. |
| **Output Formatting** | 15% | HTML table is well-styled, grade colors are applied, table is readable with proper headers and alignment. |

#### Tips

- Define your student data as a PHP array at the top of the file:
  ```php
  $students = [
      ['name' => 'Alice Nguyen',   'scores' => [85, 92, 78, 90]],
      ['name' => 'Bob Tran',       'scores' => [70, 65, 80, 72]],
      // ... more students
  ];
  ```
- Use `round($average, 1)` to round averages to one decimal place.
- After calculating all results into a new array, use `usort()` with a custom comparison function to sort by average descending.
- Assign a CSS class to the grade cell based on the letter to apply color coding:
  ```php
  $gradeClass = match($grade) {
      'A' => 'grade-a',
      'B' => 'grade-b',
      // ...
  };
  ```
- Add some simple CSS in a `<style>` block to make the table readable (borders, padding, alternating row colors).

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- The grade calculator table rendered in the browser with all students and columns.
- How the average is computed — show the array and the loop (or function) that calculates it.
- How the letter grade is assigned from the average — show the `if/else` chain.
- One edge case live (a student with all 0s or all 100s) producing the correct result.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 03 — Dynamic Websites and Forms

✅ Counts toward the **midterm portfolio** (code + video).

| Item | Details |
|---|---|
| Read before class | `ebook/03-dynamic-websites-and-forms.md` |
| In-class exercise | Save to `week-03/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session03_exercise.php`) |
| Homework | Save to `week-03/homework/` — `register.php`, `survey.php`, `summary.php` |
| Deadline | Exercise 03 and Homework 03: **Sunday 23:59 of Week 4** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W03 \| Exercise \| ...` and `INS3064 \| W03 \| Homework 03 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-03/exercise.md` · `homework/session-03/homework.md` |

### 03.1 In-class exercise → `week-03/exercise/`

#### Learning Objectives
- Create HTML forms using `GET` and `POST` methods
- Access form data using `$_GET` and `$_POST` superglobals
- Validate user input (empty fields, email format, phone format)
- Display success/error messages based on validation results

---

#### Exercise A: "Contact Form" (Required)

##### Task Description
Build a fully functional **contact form** that collects the user's full name, email, phone number, and message. The form should validate **all fields** before accepting the submission and display either a success message or a list of errors. This exercise practices `POST` form handling, the `$_POST` superglobal, and input validation.

##### Step-by-Step Instructions
1. Create a new file named **`contact.php`**.
2. Build an HTML form with `method="post"` and the same file as `action`.
3. Add the following fields:
   - **Full Name** — required, minimum 2 characters
   - **Email** — required, must be a valid email format
   - **Phone Number** — required, must be 10–11 digits (Vietnamese format)
   - **Message** — required, minimum 10 characters
4. When the form is submitted:
   - Check that no field is empty
   - Validate email using `filter_var()` with `FILTER_VALIDATE_EMAIL`
   - Validate phone using `preg_match()` (digits only, 10–11 chars)
   - Validate message length
5. If **all validations pass**: show a green success box with the submitted data.
6. If **any validation fails**: show red error messages and **retain** the entered values in the form fields.

##### Self-Check
- [ ] Form uses `method="post"` and submits to the same file
- [ ] All four fields are present (name, email, phone, message)
- [ ] Empty fields produce error messages
- [ ] Invalid email is caught by `filter_var()`
- [ ] Phone validation uses `preg_match()` for 10–11 digits
- [ ] Successful submission shows a green summary box
- [ ] Form retains values after a failed submission (`htmlspecialchars`)
- [ ] `htmlspecialchars()` is used to prevent XSS

---

#### Exercise B: "Calculator Form" (Required)

##### Task Description
Create a web-based **calculator** that takes two numbers and an operation (+, −, ×, ÷) from a dropdown, then displays the result. This exercises `POST` handling, arithmetic operations, and dropdown `<select>` elements.

##### Step-by-Step Instructions
1. Create a new file named **`calculator.php`**.
2. Build a form with:
   - **Number 1** — text input
   - **Operation** — dropdown (`<select>`) with options: `+`, `−`, `×`, `÷`
   - **Number 2** — text input
3. When submitted, validate that:
   - Both inputs are **numeric** (use `is_numeric()`)
   - Division by **zero** is caught for the ÷ operation
4. Perform the calculation and display the result.
5. Format the output as a clear equation: e.g., `15 + 7 = 22`.

##### Self-Check
- [ ] Form has two numeric inputs and one `<select>` dropdown
- [ ] All four operations (+, −, ×, ÷) work correctly
- [ ] Non-numeric input triggers an error message
- [ ] Division by zero is caught and reported
- [ ] The operation dropdown retains its selection after submit
- [ ] Result is displayed as a readable equation

---

#### Exercise C: "Login Form" (Challenge / Bonus)

##### Task Description
Create a **login form** with hardcoded credentials (`admin` / `123456`). Track the number of **failed login attempts** using PHP sessions. Lock the user out after **3 failed attempts**. This exercise practices `POST` handling, `session_start()`, and basic security concepts.

##### Step-by-Step Instructions
1. Create a new file named **`login.php`**.
2. Start a PHP session at the top with `session_start()`.
3. Store the correct credentials in variables: `$validUser = "admin"` and `$validPass = "123456"`.
4. Initialize `$_SESSION["attempts"]` to `0` if it doesn't exist.
5. On form submission:
   - If `$_SESSION["attempts"] >= 3`: show "Account locked" message.
   - If credentials match: show success, reset attempts to 0.
   - If credentials don't match: increment attempts, show remaining tries.
6. Add a **"Reset Attempts"** button/link to restart.

##### Self-Check
- [ ] `session_start()` is called at the very top of the file
- [ ] Correct credentials are `admin` / `123456`
- [ ] Failed login increments the attempt counter
- [ ] Account locks after 3 failed attempts (inputs disabled)
- [ ] Successful login resets the counter to 0
- [ ] "Reset Attempts" link clears the session counter
- [ ] Form fields and button are disabled when locked

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and runs without errors | 4 | ☐ |
| **Exercise B** submitted and runs without errors | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if file loads, displays expected output, and uses required PHP features
- Deduct 2 pts if file does not run (syntax errors, wrong file name)
- Deduct 1 pt if output is incomplete or missing key requirements

### 03.2 Homework 03 → `week-03/homework/`

#### Overview

In this assignment you will build a **multi-page Registration & Survey Form** application. This exercise covers HTML forms, the PHP superglobals `$_GET` and `$_POST`, server-side form validation, and session management. The application spans three pages that guide the user through registration, a short survey, and a final summary of all collected data.

#### Requirements

##### Functional Requirements

###### Page 1 — `register.php` (Registration Form)

- A form with the following fields:
  - **Full Name** — text input, required.
  - **Email** — email input, required, must be a valid email format.
  - **Password** — password input, minimum 6 characters.
  - **Confirm Password** — must match the Password field.
  - **Age** — number input, must be between 10 and 100.
  - **Gender** — radio buttons (Male / Female / Other), required.
- On submission (POST to itself), **validate all fields server-side**:
  - If validation fails, display **inline error messages** next to each invalid field and **preserve** the previously entered values (except passwords) so the user doesn't have to re-type everything.
  - If validation passes, store the data in a **PHP session** and redirect (via `header('Location: ...')`) to `survey.php`.

###### Page 2 — `survey.php` (Survey Form)

- Only accessible if the registration session data exists; otherwise redirect back to `register.php`.
- A form with the following fields:
  - **Favorite Programming Language** — dropdown select (PHP, JavaScript, Python, Java, C++, Other).
  - **Experience Level** — radio buttons (Beginner, Intermediate, Advanced).
  - **Interests** — checkboxes (at least 5 options, e.g., Web Development, Mobile Apps, Data Science, Cybersecurity, AI/ML).
- On submission, validate that at least one interest is selected, then **merge** the survey data into the existing session and redirect to `summary.php`.

###### Page 3 — `summary.php` (Summary Page)

- Only accessible if the full session data exists; otherwise redirect back to `register.php`.
- Display **all collected data** from both the registration and survey in a clean, organized layout.
- Show a **"Thank you"** message with the user's name.
- Include a **"Start Over"** button/link that destroys the session and returns to `register.php`.

##### Technical Requirements

- Use **`session_start()`** at the top of every page to maintain state across pages.
- Use the **`$_POST`** superglobal to receive form data (not `$_GET`).
- Validation must happen **server-side** (PHP); client-side validation with HTML5 attributes (`required`, `minlength`, etc.) is encouraged as a bonus but does **not** replace server-side checks.
- Use `header('Location: ...')` for redirects (remember: no output before `header()`).
- Sanitize user input using `htmlspecialchars()` before displaying it on the summary page to prevent XSS.
- Each file must be valid HTML5 with a consistent visual style (shared CSS or inline styles).

#### Deliverables

| File | Description |
|------|-------------|
| `register.php` | Registration form with server-side validation and error display. |
| `survey.php` | Survey form that collects additional user preferences. |
| `summary.php` | Summary page displaying all collected data from registration and survey. |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| **Functionality** | 40% | All three pages work correctly end-to-end; session carries data between pages; redirects function properly; the "Start Over" flow resets everything. |
| **Validation** | 25% | All fields are validated server-side; error messages are clear and specific; previously entered values are preserved on validation failure; email format and password match are enforced. |
| **User Experience (UX)** | 20% | Clean form layout; inline errors appear next to the relevant field; consistent styling across all three pages; the summary page is well-organized and readable. |
| **Code Quality** | 15% | Proper use of sessions; clean code structure with meaningful variable names; `htmlspecialchars()` used on output; appropriate comments. |

#### Tips

- Start each file with:
  ```php
  <?php
  session_start();
  // validation / logic here
  ?>
  <!DOCTYPE html>
  <html>
  <!-- HTML here -->
  </html>
  ```
- To preserve form values after a failed validation, use the `value` attribute:
  ```html
  <input type="text" name="name" value="<?= htmlspecialchars($_POST['name'] ?? '') ?>">
  ```
- To destroy a session on "Start Over":
  ```php
  session_unset();
  session_destroy();
  header('Location: register.php');
  exit;
  ```
- Remember that `header('Location: ...')` will fail if any HTML or whitespace has been output before it — keep all PHP logic at the very top of the file.
- Test the full flow: register → survey → summary → start over → register again.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- The full multi-page flow live: register → survey → summary/"Thank you" page.
- The user's name appearing on the summary page from the data just entered.
- One validation error live (e.g., an invalid email) and how your code detects and displays it.
- Where the session data is stored between pages — point at the `$_SESSION` usage in your code.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 04 — Introduction to MySQL

✅ Counts toward the **midterm portfolio** (code + video).

| Item | Details |
|---|---|
| Read before class | `ebook/04-introduction-to-mysql.md` |
| In-class exercise | Save to `week-04/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session04_exercise.sql`) |
| Homework | Save to `week-04/homework/` — `university_db.sql` |
| Deadline | Exercise 04 and Homework 04: **Sunday 23:59 of Week 5** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W04 \| Exercise \| ...` and `INS3064 \| W04 \| Homework 04 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-04/exercise.md` · `homework/session-04/homework.md` |

### 04.1 In-class exercise → `week-04/exercise/`

#### Learning Objectives
- Understand relational database concepts (tables, columns, rows, keys)
- Navigate and use phpMyAdmin to create databases and tables
- Use `CREATE DATABASE` and `CREATE TABLE` SQL statements
- Choose appropriate MySQL data types (`INT`, `VARCHAR`, `TEXT`, `DECIMAL`, `DATE`, `ENUM`, `TIMESTAMP`)
- Define primary keys, foreign keys, `NOT NULL`, `DEFAULT`, `AUTO_INCREMENT`, and `UNIQUE` constraints

---

#### Exercise A: "Student Database" (Required)

##### Task Description
Create a **student management database** with two related tables: `students` and `classes`. This exercise introduces `CREATE DATABASE`, `CREATE TABLE`, data types, primary keys, and a basic foreign key relationship.

##### Step-by-Step Instructions
1. Open **phpMyAdmin** at `http://localhost/phpmyadmin`.
2. Go to the **SQL** tab (or create a new `.sql` file in your editor).
3. Write a `CREATE DATABASE` statement for `student_management`.
4. Write `USE student_management` to select the database.
5. Create the **`classes`** table first (it is referenced by students).
6. Create the **`students`** table with a foreign key pointing to `classes`.
7. Run the SQL in phpMyAdmin and verify both tables appear in the sidebar.
8. *(Bonus)*: Add `INSERT` statements to add 2 classes and 5 students.

##### Self-Check
- [ ] Database `student_management` is created successfully
- [ ] `classes` table has `class_id` as primary key with `AUTO_INCREMENT`
- [ ] `students` table has `student_id` as primary key with `AUTO_INCREMENT`
- [ ] `email` column has `UNIQUE` constraint
- [ ] `gender` uses `ENUM` with three options
- [ ] Foreign key `class_id` references `classes(class_id)` with `ON DELETE SET NULL`
- [ ] `DESCRIBE` commands show correct table structures
- [ ] *(Bonus)* Sample data inserts without errors

---

#### Exercise B: "Product Database" (Required)

##### Task Description
Create an **e-commerce product database** (`shop_db`) with `categories` and `products` tables. The products table includes a **foreign key** referencing categories. This exercise reinforces table creation, data types, and referential integrity.

##### Step-by-Step Instructions
1. Write SQL to create database `shop_db`.
2. Create the **`categories`** table with `category_id`, `category_name`, and `description`.
3. Create the **`products`** table with product details and a foreign key to `categories`.
4. Add `NOT NULL`, `DEFAULT`, `CHECK` (where supported), and `AUTO_INCREMENT` constraints.
5. Run the SQL and verify the structure.
6. *(Bonus)*: Insert 4 categories and 8 products with varied data.

##### Self-Check
- [ ] Database `shop_db` is created successfully
- [ ] `categories` table has `category_name` as `UNIQUE`
- [ ] `products` table uses `DECIMAL(10,2)` for `price`
- [ ] `stock_qty` has a `DEFAULT` of `0`
- [ ] `is_active` uses `TINYINT(1)` as a boolean flag
- [ ] Foreign key correctly links `products.category_id` → `categories.category_id`
- [ ] `ON UPDATE CURRENT_TIMESTAMP` is set for `updated_at`
- [ ] *(Bonus)* All sample data inserts without errors

---

#### Exercise C: "Library Database" (Challenge / Bonus)

##### Task Description
Design a **library management database** with three interconnected tables: `Books`, `Members`, and `Borrowings`. This exercise practices **many-to-many relationships** (through a junction table), composite logic, and advanced constraints.

##### Step-by-Step Instructions
1. Create database `library_db`.
2. Design and create the **`books`** table with book details.
3. Design and create the **`members`** table with member information.
4. Design and create the **`borrowings`** table (junction/transaction table) that links books and members with borrow and return dates.
5. Include appropriate constraints: `NOT NULL`, `DEFAULT`, `FOREIGN KEY`, and `CHECK`.
6. *(Bonus)*: Insert sample data: 5 books, 3 members, and 5 borrowings.

##### Self-Check
- [ ] Database `library_db` is created successfully
- [ ] `books` table has `isbn` as `UNIQUE`
- [ ] `books` tracks both `total_copies` and `available_copies`
- [ ] `members` table has `email` as `UNIQUE` and `is_active` flag
- [ ] `borrowings` table links `book_id` → `books` and `member_id` → `members`
- [ ] Both foreign keys use `ON DELETE RESTRICT` (prevent deleting referenced data)
- [ ] `status` ENUM has `'borrowed'`, `'returned'`, `'overdue'`
- [ ] `return_date` allows `NULL` (for books not yet returned)
- [ ] *(Bonus)* All sample data inserts without errors

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and tables created correctly | 4 | ☐ |
| **Exercise B** submitted and tables created correctly | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if SQL runs without errors, tables have correct columns/types/keys
- Deduct 2 pts if SQL does not run (syntax errors, missing constraints)
- Deduct 1 pt if tables are incomplete or missing key relationships

### 04.2 Homework 04 → `week-04/homework/`

#### Overview

In this assignment you will **design and create** a relational database schema for a **University Course Registration System** using MySQL. You will practice database design concepts including tables, primary keys, foreign keys, data types, constraints, and inserting sample data. The deliverable is a single `.sql` file that, when executed, creates the entire database from scratch.

#### Requirements

##### Functional Requirements

- Create a database named `university_db`.
- Design and create the following **5 tables**:

  1. **`departments`** — stores academic departments.
  2. **`instructors`** — stores instructor information, linked to a department.
  3. **`students`** — stores student information, linked to a department (major).
  4. **`courses`** — stores course information, linked to a department and an instructor.
  5. **`semesters`** — stores semester information (e.g., Fall 2024, Spring 2025).

- Create a **registration/enrollment** table (e.g., `enrollments`) that links students to courses in a given semester, with an optional grade field.

- **Insert sample data** into every table:
  - At least **5 records** per table (departments, instructors, students, courses, semesters).
  - At least **10 records** in the enrollment table (showing various student-course combinations).
  - Use realistic and meaningful data (real department names, plausible course titles, Vietnamese names for students and instructors).

##### Technical Requirements

- Deliver a **single file** named `university_db.sql`.
- The file must be **idempotent** — include `DROP DATABASE IF EXISTS` and `DROP TABLE IF EXISTS` statements so it can be re-run without errors.
- Use **appropriate data types**:
  - `INT` / `BIGINT` for IDs and numeric fields.
  - `VARCHAR` with reasonable lengths for names, emails, codes.
  - `TEXT` for descriptions.
  - `DECIMAL(3,2)` or `DECIMAL(4,2)` for GPA / grades.
  - `DATE` or `DATETIME` for dates.
  - `ENUM` for fields with a fixed set of values (e.g., gender, grade letter).
- Apply **constraints**:
  - `PRIMARY KEY` on every table.
  - `FOREIGN KEY` with `ON DELETE` / `ON UPDATE` actions on all referencing columns.
  - `NOT NULL` on required fields.
  - `UNIQUE` on fields that must be unique (e.g., email, student_code, course_code).
  - `DEFAULT` values where appropriate.
  - `CHECK` constraints where useful (e.g., grade between 0.00 and 4.00).
- Use **`AUTO_INCREMENT`** for primary key IDs.
- Include a **comment header** at the top of the file with: your name, student ID, assignment name, and date.
- Add **inline comments** explaining the purpose of each table and each constraint.

#### Deliverables

| File | Description |
|------|-------------|
| `university_db.sql` | Complete SQL script that creates the database, all tables with constraints, and inserts all sample data. |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| **Schema Design** | 40% | Tables are well-structured; relationships (1:N, M:N) are correctly modeled with foreign keys; the enrollment table properly references students, courses, and semesters; no redundant columns. |
| **Data Types & Constraints** | 25% | Appropriate data types chosen for every column; all primary keys, foreign keys, NOT NULL, UNIQUE, and DEFAULT constraints are correctly applied; foreign key actions are specified. |
| **Sample Data** | 20% | At least 5 records per main table and 10 enrollments; data is realistic and internally consistent (foreign key values match existing records); enough variety to be useful for query testing in Homework 5. |
| **Naming Conventions** | 15% | Table and column names are lowercase with underscores (snake_case), consistent, and descriptive; no reserved words used as identifiers; clear and helpful comments throughout. |

#### Tips

- Start with an **Entity-Relationship diagram** on paper (or with a tool like dbdiagram.io) before writing SQL.
- Create tables in **dependency order**: tables with no foreign keys first (departments, semesters), then tables that reference them (instructors, students, courses), then the junction table (enrollments).
- Example structure:
  ```sql
  CREATE TABLE departments (
      id          INT AUTO_INCREMENT PRIMARY KEY,
      name        VARCHAR(100) NOT NULL UNIQUE,
      code        VARCHAR(10)  NOT NULL UNIQUE,
      created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB;
  ```
- Use `ENGINE=InnoDB` to ensure foreign key support.
- For the enrollment table, consider a **composite unique constraint** to prevent duplicate enrollments:
  ```sql
  UNIQUE KEY `unique_enrollment` (`student_id`, `course_id`, `semester_id`)
  ```
- Test your script by running it in MySQL: `mysql -u root -p < university_db.sql`

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- phpMyAdmin open on your `university_db` database.
- The full table list (around 6 tables, including the enrollment table).
- The `students` and `enrollments` tables open with the primary key and foreign key columns pointed out.
- Why you chose 1–2 of the data types you used (e.g., `DECIMAL(3,2)` for GPA, `ENUM` for gender).
- Sample rows visible in at least one table.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 05 — Introduction to SQL

✅ Counts toward the **midterm portfolio** (code + video).

| Item | Details |
|---|---|
| Read before class | `ebook/05-introduction-to-sql.md` |
| In-class exercise | Save to `week-05/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session05_exercise.sql`) |
| Homework | Save to `week-05/homework/` — `university_queries.sql` |
| Deadline | Exercise 05 and Homework 05: **Sunday 23:59 of Week 6** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W05 \| Exercise \| ...` and `INS3064 \| W05 \| Homework 05 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-05/exercise.md` · `homework/session-05/homework.md` |

### 05.1 In-class exercise → `week-05/exercise/`

#### Learning Objectives
- Use `INSERT INTO` to add single and multiple rows of data
- Write `SELECT` queries with `WHERE`, `AND`/`OR`, `LIKE`, `BETWEEN`, and `IN`
- Sort results with `ORDER BY` (ascending/descending)
- Limit output with `LIMIT` and `OFFSET` for pagination
- Update existing data with `UPDATE ... SET ... WHERE`
- Delete data with `DELETE ... WHERE`
- Use aggregate functions: `COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`

---

#### Exercise A: "Basic CRUD" (Required)

##### Task Description
Practice the four fundamental SQL operations — **Create** (`INSERT`), **Read** (`SELECT`), **Update** (`UPDATE`), and **Delete** (`DELETE`) — on the `shop_db.products` table from Session 4.

##### Step-by-Step Instructions
1. Open phpMyAdmin and select the `shop_db` database.
2. If you did not create `shop_db` in Session 4, run the provided setup script first.
3. **INSERT**: Add 10 products across different categories using `INSERT INTO`.
4. **SELECT with WHERE**: Query products matching specific conditions.
5. **UPDATE**: Modify the price and stock of a product.
6. **DELETE**: Remove a product from the table.
7. Run each query one at a time in the SQL tab and verify the results.

##### Self-Check
- [ ] 10 products are inserted successfully
- [ ] `WHERE` with `>` correctly filters expensive products
- [ ] `BETWEEN` returns the correct range of products
- [ ] `LIKE '%Pro%'` matches product names containing "Pro"
- [ ] `IN (1, 4)` returns products from the specified categories
- [ ] `UPDATE` correctly modifies the iPhone 15 price
- [ ] `DELETE` removes inactive products
- [ ] Final `SELECT` shows the correct remaining products

---

#### Exercise B: "Advanced Queries" (Required)

##### Task Description
Write more advanced `SELECT` queries using `ORDER BY`, `LIMIT`, `OFFSET`, aggregate functions, `GROUP BY`, and `HAVING`. These are the queries you'll use most in real-world PHP applications.

##### Step-by-Step Instructions
1. Continue using the `shop_db` database.
2. Make sure you have at least 8–10 products in the table (from Exercise A).
3. Write queries for each task below.
4. Run each query and verify the result set.

##### Self-Check
- [ ] `ORDER BY ... DESC` correctly sorts from highest to lowest
- [ ] `LIMIT 5` returns exactly 5 rows
- [ ] `LIMIT 3 OFFSET 3` correctly returns "page 2" of results
- [ ] `LIKE` pattern matching works for partial name searches
- [ ] `COUNT()` with `GROUP BY` counts products per category
- [ ] `AVG()`, `MIN()`, `MAX()` aggregate functions work correctly
- [ ] `SUM(price * stock_qty)` calculates total inventory value
- [ ] `HAVING` filters groups after aggregation (unlike `WHERE`)

---

#### Exercise C: "Reporting" (Challenge / Bonus)

##### Task Description
Write analytical SQL queries to generate **business reports** from the `shop_db` database. This exercise combines aggregate functions, subqueries, `CASE` expressions, and complex conditions to produce real-world insights.

##### Step-by-Step Instructions
1. Continue using the `shop_db` database.
2. Write queries for each report below.
3. Think about how these queries would be used in a PHP admin dashboard.

##### Self-Check
- [ ] Report 1 calculates total inventory value using `SUM(price * stock_qty)`
- [ ] Report 2 uses `CASE` to create stock status labels
- [ ] Report 3 ranks products within each category (uses session variables)
- [ ] Report 4 groups products into price ranges using `CASE`
- [ ] Report 5 combines multiple aggregates into a dashboard view
- [ ] Report 6 correctly uses `ORDER BY` with a calculated column and `LIMIT 3`
- [ ] All queries run without errors in phpMyAdmin

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and queries run correctly | 4 | ☐ |
| **Exercise B** submitted and queries run correctly | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if SQL runs without errors, queries return correct results
- Deduct 2 pts if SQL does not run (syntax errors)
- Deduct 1 pt if queries return incomplete or incorrect results

### 05.2 Homework 05 → `week-05/homework/`

#### Overview

In this assignment you will write **10 SQL queries** against the University Course Registration database you created in Homework 4. This exercise reinforces your understanding of core SQL operations: `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, `LIKE`, `JOIN`, aggregate functions, and grouping. Each query must include a comment explaining what it does, along with the expected output.

#### Requirements

##### Functional Requirements

Your `university_queries.sql` file must contain **10 queries** that cover the following topics. Each query must be preceded by a **multi-line comment** explaining its purpose.

| # | Topic | Description |
|---|-------|-------------|
| 1 | **Basic SELECT** | Retrieve all columns from one table (e.g., list all students). |
| 2 | **WHERE with comparison** | Filter records using a comparison operator (e.g., students with GPA > 3.0). |
| 3 | **WHERE with AND/OR** | Combine multiple conditions (e.g., courses in a specific department with credits >= 3). |
| 4 | **ORDER BY** | Sort results by one or more columns (e.g., students ordered by last name ascending). |
| 5 | **LIMIT** | Return only a fixed number of rows (e.g., top 3 highest-graded enrollments). |
| 6 | **LIKE** | Search for a pattern in text (e.g., courses whose title contains "Introduction", or instructors whose name starts with "Ng"). |
| 7 | **Aggregate — COUNT / SUM** | Use an aggregate function (e.g., count the number of students per department, or total credits for all courses). |
| 8 | **Aggregate with GROUP BY + HAVING** | Group results and filter groups (e.g., departments that have more than 2 courses, or students enrolled in more than 3 courses). |
| 9 | **JOIN — two tables** | Join two tables using a foreign key (e.g., list all courses with their instructor names). |
| 10 | **JOIN — three or more tables** | A multi-table join (e.g., list all enrollments with student name, course title, semester name, and grade). |

##### Technical Requirements

- Deliver a **single file** named `university_queries.sql`.
- Begin the file with a **comment header** (name, student ID, assignment, date).
- Each query must have a **comment block** directly above it in the following format:
  ```sql
  /*
   * Query N: <Short Title>
   * Description: <What this query does and why>
   * Expected Output: <Brief description of what the result set looks like>
   */
  ```
- After each query, include a **comment block showing the expected output** as a text table (use your best guess based on your sample data from Homework 4):
  ```sql
  /*
   * +----+-------------------+------+
   * | id | name              | gpa  |
   * +----+-------------------+------+
   * |  1 | Nguyen Van An     | 3.50 |
   * |  2 | Tran Thi Bich     | 3.80 |
   * ...
   * +----+-------------------+------+
   * (5 rows)
   */
  ```
- Use **uppercase SQL keywords** (`SELECT`, `FROM`, `WHERE`, `ORDER BY`, etc.) — this is the standard SQL formatting convention.
- End each statement with a semicolon (`;`).
- Use **column aliases** (`AS`) meaningfully in at least 2 queries to make output columns more readable.
- Include a `USE university_db;` statement at the top (after the header) so the script targets the correct database.

#### Deliverables

| File | Description |
|------|-------------|
| `university_queries.sql` | SQL script containing 10 commented queries with expected outputs. |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| **Correctness** | 40% | All 10 queries execute without errors on the database from Homework 4; results are logically correct and match the stated purpose of each query. |
| **Query Complexity** | 25% | Queries demonstrate a solid range of SQL features — not just simple `SELECT *`; proper use of joins, aggregates, grouping, filtering, and sorting as specified. |
| **Comments & Documentation** | 20% | Every query has a clear comment block with title, description, and expected output; the file header is present; comments are accurate and helpful. |
| **Output Matching** | 15% | Expected output blocks are included after each query and are consistent with the sample data from Homework 4; output formatting is clear and readable. |

#### Tips

- Run your Homework 4 script first to ensure the database and data exist before testing queries.
- Test each query individually in MySQL and copy the actual output to format your expected results.
- Use `FORMAT()` or `ROUND()` for numeric output if needed for readability.
- For the `LIKE` query, try patterns like `'%Introduction%'` or `'Ng%'` — remember `%` matches any sequence of characters.
- Example of a well-commented query:
  ```sql
  /*
   * Query 9: Courses with Instructor Names
   * Description: Joins the courses and instructors tables to show
   *              each course title alongside the instructor who teaches it.
   * Expected Output: A list of course titles with instructor full names.
   */
  SELECT
      c.course_code,
      c.title        AS course_title,
      CONCAT(i.first_name, ' ', i.last_name) AS instructor_name
  FROM courses c
  JOIN instructors i ON c.instructor_id = i.id
  ORDER BY c.course_code;
  ```
- Double-check that your expected output counts (row numbers) are accurate — an easy mistake to make.
- If your Homework 4 data changes, remember to update the expected outputs here too.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- The SQL tab in phpMyAdmin open on your Homework 4 database.
- One JOIN or GROUP BY query from your file, selected and ready to run.
- The description comment above that query read out loud.
- The query run live with no errors.
- The result set on screen matching your expected-output comment.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 06 — Database Design

✅ Counts toward the **midterm portfolio** (code + video).

| Item | Details |
|---|---|
| Read before class | `ebook/06-database-design.md` |
| In-class exercise | Save to `week-06/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session06_exercise.sql`) |
| Homework | Save to `week-06/homework/` — `bookstore_erd.md`, `bookstore_db.sql` |
| Deadline | Exercise 06 and Homework 06: **Sunday 23:59 of Week 7** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W06 \| Exercise \| ...` and `INS3064 \| W06 \| Homework 06 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-06/exercise.md` · `homework/session-06/homework.md` |

### 06.1 In-class exercise → `week-06/exercise/`

#### Learning Objectives
- Apply normalization rules (1NF, 2NF, 3NF) to eliminate data redundancy
- Identify and implement one-to-one, one-to-many, and many-to-many relationships
- Define primary keys, foreign keys, and composite keys correctly
- Write `CREATE TABLE` statements with proper constraints

---

#### Exercise A: Blog Database Design (Required)

##### Task Description

You are designing the database for a blogging platform. The system needs to store users who write posts, organize posts into categories, allow readers to comment, and tag posts with multiple keywords (a post can have many tags, and a tag can apply to many posts).

Design and create **five tables** that satisfy these requirements:

| Table | Purpose |
|-------|---------|
| `blog_users` | Registered authors and commenters |
| `categories` | Post categories (e.g., Tech, Travel) |
| `posts` | Blog articles written by users |
| `comments` | Reader comments on posts |
| `tags` | Keywords (e.g., PHP, MySQL, Design) |

The `posts ↔ tags` relationship is **many-to-many** — you will need a junction table.

##### Step-by-Step Instructions

1. Draw (on paper or mentally) the entity-relationship diagram:
   - Each **user** can write **many posts** (1:N)
   - Each **category** can contain **many posts** (1:N)
   - Each **post** can have **many comments** (1:N)
   - Each **user** can write **many comments** (1:N)
   - Each **post** can have **many tags**, and each **tag** can belong to **many posts** (N:N)
2. Create the `blog_users` table with `id` (PK, AUTO_INCREMENT), `username`, `email`, `password_hash`, `created_at`.
3. Create the `categories` table with `id` (PK), `name`, `slug`.
4. Create the `posts` table with `id` (PK), `user_id` (FK → blog_users), `category_id` (FK → categories), `title`, `slug`, `body`, `status` (ENUM: draft/published), `published_at`, `created_at`.
5. Create the `comments` table with `id` (PK), `post_id` (FK → posts), `user_id` (FK → blog_users), `body`, `created_at`.
6. Create the `tags` table with `id` (PK), `name`, `slug`.
7. Create the `post_tags` junction table with a **composite primary key** `(post_id, tag_id)` and foreign keys to `posts` and `tags`.
8. Add appropriate `ON DELETE CASCADE` or `ON DELETE SET NULL` rules.

##### Self-Check

- [ ] `blog_users.id` is PRIMARY KEY with AUTO_INCREMENT
- [ ] `posts.user_id` is a FOREIGN KEY referencing `blog_users(id)`
- [ ] `posts.category_id` is a FOREIGN KEY referencing `categories(id)`
- [ ] `comments` has foreign keys to both `posts` and `blog_users`
- [ ] `post_tags` has a composite primary key `(post_id, tag_id)`
- [ ] All foreign key constraints include `ON DELETE` action
- [ ] All tables use `ENGINE=InnoDB` (required for FK support)

---

#### Exercise B: E-commerce Database Design (Required)

##### Task Description

Design the database for a small e-commerce store. Customers place orders that contain one or more products. Products belong to categories. Each line item in an order stores the quantity and the price at the time of purchase (snapshot, not current price).

Design and create **five tables**: `customers`, `categories`, `products`, `orders`, `order_items`.

##### Step-by-Step Instructions

1. Identify the relationships:
   - A **customer** places **many orders** (1:N)
   - An **order** contains **many order items** (1:N)
   - A **product** can appear in **many order items** (1:N)
   - A **category** contains **many products** (1:N)
2. Create `customers` with `id`, `full_name`, `email` (UNIQUE), `phone`, `address`, `created_at`.
3. Create `categories` with `id`, `name`, `parent_id` (self-referencing FK for sub-categories, NULLABLE).
4. Create `products` with `id`, `category_id` (FK → categories), `name`, `description`, `price` (DECIMAL), `stock_quantity`, `created_at`.
5. Create `orders` with `id`, `customer_id` (FK → customers), `status` (ENUM: pending/processing/shipped/delivered/cancelled), `total_amount` (DECIMAL), `created_at`.
6. Create `order_items` with `id`, `order_id` (FK → orders), `product_id` (FK → products), `quantity`, `unit_price` (DECIMAL) — **this stores the price at time of purchase**.
7. Add indexes on frequently queried columns (`email`, `customer_id`, `status`).

##### Self-Check

- [ ] `customers.email` has a UNIQUE constraint
- [ ] `categories.parent_id` is NULLABLE (top-level categories have NULL)
- [ ] `products.price` uses DECIMAL(10,2), not FLOAT
- [ ] `orders.total_amount` uses DECIMAL(10,2)
- [ ] `order_items.unit_price` stores the historical price (not a FK)
- [ ] `order_items` has a composite index on `(order_id, product_id)` or both are individually indexed
- [ ] All tables use InnoDB engine

---

#### Exercise C: Normalize This (Challenge/Bonus)

##### Task Description

You are given a **denormalized** table called `raw_student_courses` that stores everything in one flat table. Your task is to identify normalization violations and convert it into **3NF** (Third Normal Form) by splitting it into properly related tables.

**Denormalized table:**

| student_id | student_name | student_email | course_code | course_name       | instructor_name | instructor_email     | grade | semester |
|------------|-------------|---------------|-------------|-------------------|-----------------|----------------------|-------|----------|
| 1          | An Nguyen   | an@vnu.edu.vn | CS101       | Intro to CS       | Dr. Tuan        | tuan@vnu.edu.vn      | A     | Fall2024 |
| 1          | An Nguyen   | an@vnu.edu.vn | MA201       | Linear Algebra    | Dr. Lan          | lan@vnu.edu.vn       | B+    | Fall2024 |
| 2          | Binh Tran   | binh@vnu.edu.vn| CS101      | Intro to CS       | Dr. Tuan        | tuan@vnu.edu.vn      | A-    | Fall2024 |
| 3          | Chi Le      | chi@vnu.edu.vn | CS101       | Intro to CS       | Dr. Tuan        | tuan@vnu.edu.vn      | B     | Fall2024 |
| 3          | Chi Le      | chi@vnu.edu.vn | PH100       | Physics I         | Dr. Hung         | hung@vnu.edu.vn      | A     | Spr2025 |

##### Step-by-Step Instructions

1. **Identify 1NF violations**: Are there repeating groups or multi-valued columns? (This table is already in 1NF — each cell holds a single value.)
2. **Identify 2NF violations**: Are there partial dependencies? (If the PK is composite `(student_id, course_code)`, which columns depend on only *part* of the key?)
3. **Identify 3NF violations**: Are there transitive dependencies? (e.g., `instructor_email` depends on `instructor_name`, which depends on `course_code`.)
4. Design normalized tables:
   - `students` — student_id (PK), student_name, student_email
   - `instructors` — instructor_id (PK), instructor_name, instructor_email
   - `courses` — course_code (PK), course_name, instructor_id (FK)
   - `enrollments` — student_id (FK), course_code (FK), grade, semester (composite PK)
5. Write the `CREATE TABLE` statements.
6. Write `INSERT` statements to populate the normalized tables with the data from the denormalized table.

##### Self-Check

- [ ] No student name or email is stored more than once (2NF)
- [ ] No instructor email is stored next to each course row (3NF — no transitive dependency)
- [ ] `students` table has `student_id` as PK
- [ ] `instructors` table has its own `instructor_id` as PK (surrogate key)
- [ ] `courses.instructor_id` is a FK referencing `instructors`
- [ ] `enrollments` has a composite PK `(student_id, course_code)`
- [ ] The JOIN query reconstructs all 5 original rows exactly

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and tables created correctly | 4 | ☐ |
| **Exercise B** submitted and tables created correctly | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if SQL runs without errors, tables have correct columns/types/keys/FK
- Deduct 2 pts if SQL does not run or missing foreign keys
- Deduct 1 pt if normalization is incomplete or missing constraints

### 06.2 Homework 06 → `week-06/homework/`

#### Overview

Design a complete relational database for an **Online Bookstore** system. You will create an Entity-Relationship Diagram (ERD), normalize your design to Third Normal Form (3NF), write the full SQL schema with constraints, and populate the database with realistic sample data. This assignment builds the foundation for Homework 7 (Advanced SQL queries).

#### Requirements

##### Functional Requirements

1. **Tables** — Your database must include all of the following tables:
   - `authors` — Author information (name, biography, nationality, etc.)
   - `publishers` — Publisher details (name, address, website, etc.)
   - `categories` — Book categories/genres (name, description, parent category for sub-genres)
   - `books` — Book catalog (title, ISBN, price, stock, publication date, etc.)
   - `book_authors` — Many-to-many relationship between books and authors
   - `book_categories` — Many-to-many relationship between books and categories
   - `customers` — Customer accounts (name, email, password hash, address, etc.)
   - `orders` — Order header (customer, order date, status, total, shipping address)
   - `order_items` — Line items per order (book, quantity, unit price, subtotal)
   - `reviews` — Customer reviews of books (rating 1–5, comment, date)

2. **Relationships** — Implement the following:
   - A book can have **many** authors; an author can write **many** books (M:N).
   - A book can belong to **many** categories; a category contains **many** books (M:N).
   - A book has **one** publisher; a publisher publishes **many** books (1:N).
   - A customer can place **many** orders (1:N).
   - An order contains **many** order items; each item refers to **one** book (M:N via order_items).
   - A customer can write **many** reviews; each review is for **one** book (1:N from customer, 1:N from book).

3. **Normalization** — Ensure your design is in **Third Normal Form (3NF)**:
   - 1NF: All columns contain atomic values; no repeating groups.
   - 2NF: No partial dependencies (every non-key attribute depends on the whole primary key).
   - 3NF: No transitive dependencies (non-key attributes do not depend on other non-key attributes).
   - In your `bookstore_db.sql`, include a comment block explaining how you achieved 3NF.

4. **Entity-Relationship Diagram (ERD)** — Create a **text-based ERD** in `bookstore_erd.md` showing:
   - All entities (tables) with their attributes, marking primary keys (PK) and foreign keys (FK).
   - All relationships with cardinality notation (1:1, 1:N, M:N).
   - Use ASCII art, Markdown tables, or a clear text notation (e.g., Crow's Foot in text).

##### Technical Requirements

5. **SQL Schema** (`bookstore_db.sql`):
   - Write `CREATE TABLE` statements for every table.
   - Include the following constraints where appropriate:
     - `PRIMARY KEY` (auto-increment for surrogate keys)
     - `FOREIGN KEY` with appropriate `ON DELETE` / `ON UPDATE` actions
     - `NOT NULL` for required fields
     - `UNIQUE` for ISBN, email, etc.
     - `CHECK` constraints (e.g., rating between 1 and 5, price > 0, stock >= 0)
     - `DEFAULT` values (e.g., order status, timestamps)
     - Appropriate data types (`INT`, `DECIMAL`, `VARCHAR`, `TEXT`, `DATE`, `DATETIME`, `ENUM`)
   - Use `InnoDB` engine and `utf8mb4` charset.

6. **Sample Data** — Insert at least:
   - 8 books, 6 authors, 4 publishers, 5 categories
   - 5 customers, 6 orders with 12+ order items total
   - 10 reviews
   - All foreign key relationships must be correctly linked.

#### Deliverables

| File | Description |
|------|-------------|
| `bookstore_erd.md` | Text-based ERD with all entities, attributes, and relationships |
| `bookstore_db.sql` | Complete SQL file: normalization explanation, CREATE TABLE statements with constraints, INSERT statements for sample data |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| Schema Design | 35 | All required tables, correct relationships, appropriate data types, complete coverage of the bookstore domain |
| Normalization | 25 | Proper 3NF design, clear explanation, no redundancy, junction tables for M:N relationships |
| Constraints | 20 | Correct PKs, FKs, NOT NULL, UNIQUE, CHECK, DEFAULT; appropriate ON DELETE/ON UPDATE actions |
| Sample Data | 10 | Sufficient, realistic data that satisfies all constraints and demonstrates relationships |
| ERD Clarity | 10 | Clear, readable diagram showing all entities, attributes, and cardinality |

#### Tips

- **Start with the ERD.** Sketch your tables and relationships on paper before writing SQL.
- **Think in nouns and verbs.** Nouns → entities; verbs → relationships.
- **Junction tables** are the key to M:N relationships. Each junction table needs a composite primary key (or its own surrogate key plus a UNIQUE constraint on the pair).
- **ON DELETE choices:** Use `CASCADE` for dependent data (e.g., deleting an order deletes its items), `SET NULL` for optional references, and `RESTRICT` when deletion should be blocked.
- **Test your SQL.** Run `source bookstore_db.sql` in MySQL to verify it executes without errors.
- **3NF checklist:** After designing, verify that no table has a column that depends on only part of the primary key (2NF) or depends on another non-key column (3NF).
- Review Session 6 lecture slides on ER modeling and normalization before starting.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your ERD on screen (from `bookstore_erd.md` or a diagram tool).
- The two M:N relationships (books↔authors, books↔categories) and the junction tables that resolve them.
- Why your design satisfies 3NF — point at one example on the ERD.
- The `bookstore_db.sql` import succeeding in phpMyAdmin, with the created tables and sample data visible.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 07 — Advanced SQL

✅ Counts toward the **midterm portfolio** (code + video).

| Item | Details |
|---|---|
| Read before class | `ebook/07-advanced-sql.md` |
| In-class exercise | Save to `week-07/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session07_exercise.sql`) |
| Homework | Save to `week-07/homework/` — `bookstore_queries.sql` |
| Deadline | Exercise 07 and Homework 07: **Sunday 23:59 of Week 8** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W07 \| Exercise \| ...` and `INS3064 \| W07 \| Homework 07 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-07/exercise.md` · `homework/session-07/homework.md` |

### 07.1 In-class exercise → `week-07/exercise/`

#### Learning Objectives
- Write INNER JOIN, LEFT JOIN, and RIGHT JOIN queries across multiple tables
- Use subqueries to filter and compute derived data
- Apply aggregate functions (COUNT, SUM, AVG, MAX, MIN) with GROUP BY and HAVING
- Build real-world report queries combining joins, grouping, and subqueries

---

#### Setup

Run this script before starting the exercises. It creates the `shop_db` database with sample data.

```sql
-- Session 07 — Setup: shop_db with sample data

DROP DATABASE IF EXISTS shop_db;
CREATE DATABASE shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shop_db;

CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    city VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    order_date DATE NOT NULL,
    status ENUM('pending','shipped','delivered','cancelled') DEFAULT 'pending',
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Seed data
INSERT INTO customers (full_name, email, city) VALUES
('An Nguyen',   'an@gmail.com',    'Hanoi'),
('Binh Tran',   'binh@gmail.com',  'Hanoi'),
('Chi Le',      'chi@gmail.com',   'HCMC'),
('Dung Pham',   'dung@gmail.com',  'Da Nang'),
('Emi Hoang',   'emi@gmail.com',   'HCMC'),
('Giang Vo',    'giang@gmail.com', 'Hue');

INSERT INTO categories (name, slug) VALUES
('Electronics', 'electronics'),
('Clothing',    'clothing'),
('Books',       'books'),
('Sports',      'sports'),
('Toys',        'toys');

INSERT INTO products (category_id, name, price, stock) VALUES
(1, 'Laptop',         1200.00, 15),
(1, 'Smartphone',      800.00, 30),
(1, 'Headphones',       50.00, 100),
(2, 'T-Shirt',          15.00, 200),
(2, 'Jeans',            40.00, 80),
(2, 'Jacket',           85.00, 40),
(3, 'PHP Programming',  35.00, 50),
(3, 'MySQL Cookbook',    45.00, 30),
(4, 'Football',         25.00, 60),
(4, 'Tennis Racket',    95.00, 20);

INSERT INTO orders (customer_id, order_date, status) VALUES
(1, '2024-09-15', 'delivered'),
(1, '2024-10-01', 'delivered'),
(2, '2024-09-20', 'shipped'),
(2, '2024-11-05', 'delivered'),
(3, '2024-10-10', 'delivered'),
(3, '2024-10-25', 'pending'),
(4, '2024-11-01', 'cancelled'),
(5, '2024-11-10', 'delivered'),
(5, '2024-11-15', 'shipped'),
(5, '2024-12-01', 'pending');

INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
(1,  1, 1, 1200.00),  -- An buys Laptop
(1,  3, 2,   50.00),  -- An buys 2 Headphones
(2,  2, 1,  800.00),  -- An buys Smartphone
(2,  7, 1,   35.00),  -- An buys PHP Programming
(3,  4, 3,   15.00),  -- Binh buys 3 T-Shirts
(3,  8, 1,   45.00),  -- Binh buys MySQL Cookbook
(4,  9, 2,   25.00),  -- Binh buys 2 Footballs
(5,  1, 1, 1200.00),  -- Chi buys Laptop
(5,  5, 2,   40.00),  -- Chi buys 2 Jeans
(6,  6, 1,   85.00),  -- Chi buys Jacket (pending)
(7,  9, 1,   25.00),  -- Dung buys Football (cancelled)
(8,  2, 1,  800.00),  -- Emi buys Smartphone
(8, 10, 1,   95.00),  -- Emi buys Tennis Racket
(9,  7, 2,   35.00),  -- Emi buys 2 PHP Programming
(10, 3, 1,   50.00),  -- Emi buys Headphones
(10, 4, 5,   15.00);  -- Emi buys 5 T-Shirts
```

---

#### Exercise A: JOIN Queries (Required)

##### Task Description

Write **six** SELECT queries using different types of JOINs. Each query must produce the exact output shown below.

##### Step-by-Step Instructions

**Query 1 — Orders with Customer Info (INNER JOIN)**

Write a query that shows each order's ID, order date, status, and the customer's full name and city. Only include orders that have a matching customer.

```sql
-- Query 1: Orders with customer info
-- Expected columns: order_id, order_date, status, full_name, city
-- TODO: Write your INNER JOIN query here
```

**Expected Output (partial):**

| order_id | order_date | status    | full_name  | city     |
|----------|------------|-----------|------------|----------|
| 1        | 2024-09-15 | delivered | An Nguyen  | Hanoi    |
| 2        | 2024-10-01 | delivered | An Nguyen  | Hanoi    |
| ...      | ...        | ...       | ...        | ...      |

**Query 2 — Products with Category Name (LEFT JOIN)**

Show all products with their category name. Include products even if they have no category assigned.

```sql
-- Query 2: Products with category name (include products with no category)
-- Expected columns: product_name, price, category_name
-- TODO: Write your LEFT JOIN query here
```

**Query 3 — Categories with No Products (LEFT JOIN + IS NULL)**

List categories that have zero products assigned to them.

```sql
-- Query 3: Categories with no products
-- Expected columns: category_id, category_name
-- TODO: Write your query using LEFT JOIN and IS NULL
```

**Expected Output:**

| category_id | category_name |
|-------------|---------------|
| 5           | Toys          |

**Query 4 — Order Line Items with Product and Category**

Show each order item with the product name, category name, quantity, and line total (quantity × unit_price).

```sql
-- Query 4: Detailed order line items
-- Expected columns: order_id, product_name, category_name, quantity, unit_price, line_total
-- TODO: Write your multi-table JOIN query here
```

**Query 5 — Customers and Their Order Count (LEFT JOIN)**

List all customers and how many orders they have placed, including customers with zero orders.

```sql
-- Query 5: Customer order count
-- Expected columns: full_name, order_count
-- TODO: Use LEFT JOIN + GROUP BY
```

**Expected Output:**

| full_name   | order_count |
|-------------|-------------|
| An Nguyen   | 2           |
| Binh Tran   | 2           |
| Chi Le      | 2           |
| Dung Pham   | 1           |
| Emi Hoang   | 3           |
| Giang Vo    | 0           |

**Query 6 — Products Never Ordered (Subquery or LEFT JOIN)**

Find products that have never appeared in any order item.

```sql
-- Query 6: Products never ordered
-- Expected columns: product_id, product_name, price
-- TODO: Use a subquery with NOT IN, or LEFT JOIN + IS NULL
```

**Expected Output:**

| product_id | product_name   | price  |
|------------|----------------|--------|
| (check)    | (verify yours) |        |

##### Self-Check

- [ ] Query 1 uses `INNER JOIN` and returns exactly 10 rows
- [ ] Query 2 uses `LEFT JOIN` so all products appear even if `category_id IS NULL`
- [ ] Query 3 returns "Toys" category (no products with category_id = 5)
- [ ] Query 4 computes `line_total` as `quantity * unit_price`
- [ ] Query 5 shows Giang Vo with 0 orders
- [ ] Query 6 identifies products not found in `order_items`

---

#### Exercise B: Reporting with Aggregate Functions (Required)

##### Task Description

Write **five** report queries using `GROUP BY`, `HAVING`, and aggregate functions to generate business insights.

##### Step-by-Step Instructions

**Query 1 — Revenue by Category**

Calculate total revenue (sum of quantity × unit_price) for each category. Sort by revenue descending.

```sql
-- Query 1: Revenue by category
-- Expected columns: category_name, total_revenue
-- Expected output (approximate):
-- | Electronics | 4500.00 |
-- | Clothing    |  360.00 |
-- | Books       |  210.00 |
-- | Sports      |  145.00 |
-- TODO: JOIN products, categories, order_items → GROUP BY category
```

**Query 2 — Top 5 Customers by Total Spending**

Rank customers by their total spending (sum of quantity × unit_price across all their orders). Show the top 5.

```sql
-- Query 2: Top 5 customers by spending
-- Expected columns: full_name, total_spent, order_count
-- TODO: JOIN customers, orders, order_items → GROUP BY customer → ORDER BY total_spent DESC → LIMIT 5
```

**Query 3 — Average Order Value per Customer**

Calculate the average order value for each customer. An order's value is the sum of its line items.

```sql
-- Query 3: Average order value per customer
-- Expected columns: full_name, num_orders, avg_order_value
-- HINT: Use a subquery or derived table to first compute each order's total,
--        then average those totals per customer.
-- TODO
```

**Query 4 — Monthly Revenue Report**

Show total revenue grouped by year-month (e.g., `2024-09`, `2024-10`, etc.).

```sql
-- Query 4: Monthly revenue
-- Expected columns: month, monthly_revenue
-- HINT: Use DATE_FORMAT(order_date, '%Y-%m') to extract year-month
-- TODO
```

**Expected Output:**

| month   | monthly_revenue |
|---------|-----------------|
| 2024-09 | 1425.00         |
| 2024-10 | 1520.00         |
| 2024-11 | 1240.00         |
| 2024-12 | 125.00          |

**Query 5 — Categories with High Average Price (HAVING)**

Find categories where the average product price is greater than $50.

```sql
-- Query 5: Categories with avg price > 50
-- Expected columns: category_name, avg_price, product_count
-- HINT: GROUP BY category, then HAVING AVG(price) > 50
-- TODO
```

##### Self-Check

- [ ] Query 1 includes all categories (even Toys if it has revenue from cancelled orders — think about whether to filter by status)
- [ ] Query 2 LIMITs to 5 results
- [ ] Query 3 uses a subquery or derived table for per-order totals
- [ ] Query 4 uses `DATE_FORMAT` or `YEAR()`/`MONTH()` for grouping
- [ ] Query 5 uses `HAVING`, not `WHERE`, for the aggregate condition

---

#### Exercise C: Complex Queries (Challenge/Bonus)

##### Task Description

Write two advanced queries that combine multiple SQL concepts.

##### Step-by-Step Instructions

**Query 1 — Month-over-Month Revenue Growth**

Calculate the revenue for each month and the **percentage growth** compared to the previous month.

```sql
-- Query 1: Month-over-month revenue growth
-- Expected columns: month, monthly_revenue, prev_month_revenue, growth_pct
-- HINT: Use a self-join or window function (if MySQL 8.0+):
--
-- Approach with self-join (works on all MySQL versions):
--   1. Create a CTE or subquery with monthly totals
--   2. Self-join on month = prev_month + 1 month
--   3. Calculate: (current - previous) / previous * 100
--
-- Approach with LAG() (MySQL 8.0+):
--   SELECT month, revenue,
--          LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
--          ROUND((revenue - LAG(revenue) OVER (ORDER BY month)) /
--                LAG(revenue) OVER (ORDER BY month) * 100, 1) AS growth_pct
--   FROM monthly_revenue_cte;

-- TODO: Write your query here
```

**Expected Output (approximate):**

| month   | monthly_revenue | prev_month_revenue | growth_pct |
|---------|-----------------|--------------------|-----------|
| 2024-09 | 1425.00         | NULL               | NULL      |
| 2024-10 | 1520.00         | 1425.00            | 6.7       |
| 2024-11 | 1240.00         | 1520.00            | -18.4     |
| 2024-12 | 125.00          | 1240.00            | -89.9     |

**Query 2 — Customers Who Bought from Every Category**

Find customers who have purchased at least one product from **every** category in the database.

```sql
-- Query 2: Customers who bought from ALL categories
-- Expected columns: customer_id, full_name
-- HINT: This is a "division" problem. Two approaches:
--
-- Approach 1: Double NOT EXISTS
--   SELECT c.id, c.full_name
--   FROM customers c
--   WHERE NOT EXISTS (
--       SELECT cat.id FROM categories cat
--       WHERE NOT EXISTS (
--           SELECT 1 FROM orders o
--           JOIN order_items oi ON o.id = oi.order_id
--           JOIN products p ON oi.product_id = p.id
--           WHERE o.customer_id = c.id AND p.category_id = cat.id
--       )
--   );
--
-- Approach 2: GROUP BY + HAVING COUNT(DISTINCT ...) = (SELECT COUNT(*) FROM categories)

-- TODO: Write your query here (use either approach)
```

##### Self-Check

- [ ] Query 1 shows `NULL` for the first month's previous revenue and growth
- [ ] Query 1 correctly calculates the percentage (not just difference)
- [ ] Query 2 returns only customers who bought from ALL categories (including cancelled orders? — decide and document your choice)
- [ ] Both queries run without errors

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and queries return correct results | 4 | ☐ |
| **Exercise B** submitted and queries return correct results | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if SQL runs without errors, JOIN/aggregate queries return correct results
- Deduct 2 pts if SQL does not run (syntax errors)
- Deduct 1 pt if queries return incomplete or incorrect results

### 07.2 Homework 07 → `week-07/homework/`

#### Overview

Write **10 advanced SQL queries** against the Online Bookstore database you designed in Homework 6. Each query must exercise a different technique—JOINs, aggregations, subqueries, views, and combined operations. This assignment demonstrates your ability to retrieve meaningful, complex information from a relational database.

You must run Homework 6's `bookstore_db.sql` to create the database before writing these queries. All queries must execute without errors against that schema.

#### Requirements

##### Functional Requirements

Write the following 10 queries. For each query, include:
- A **comment** (`--`) above the query describing what it does in plain English.
- A **comment** showing the **expected output** (as a Markdown-style table or formatted text, right below the query as a block comment `/* ... */`).

###### JOIN Queries (3)

1. **Books with Authors** — List all books with their authors. Show book title, ISBN, and author name. Books with multiple authors should appear multiple times (one row per author).
2. **Order Details** — List all orders with customer name, order date, book title, quantity, and line total (quantity × unit price). Order by order date descending.
3. **Books with Publisher and Categories** — List each book's title, publisher name, and all category names it belongs to. Use a JOIN across at least 3 tables.

###### Aggregate Queries with GROUP BY (2)

4. **Sales by Book** — For each book, show the total quantity sold and total revenue. Order by revenue descending.
5. **Customer Order Summary** — For each customer, show the number of orders placed and the total amount spent. Include customers with zero orders.

###### Subqueries (2)

6. **Books Above Average Price** — List all books whose price is above the average book price. Show title and price.
7. **Best-Selling Author** — Find the author whose books have sold the most total quantity. Show author name and total quantity sold. Use a subquery (not LIMIT) to handle ties.

###### HAVING (1)

8. **Prolific Reviewers** — Find customers who have written more than 2 reviews. Show customer name and number of reviews. Only include reviews with a rating of 3 or higher.

###### VIEW Creation (1)

9. **Create a Book Sales Summary View** — Create a view called `v_book_sales_summary` that shows: book title, ISBN, publisher name, total quantity sold, total revenue, average review rating, and number of reviews. If a book has no sales or no reviews, show 0 or NULL as appropriate.

###### Combined Complex Query (1)

10. **Monthly Revenue Report** — Show monthly revenue for each month of the current year. Columns: month number, month name, number of orders, total items sold, total revenue. Include months with zero revenue. Use at least two techniques from: JOIN, GROUP BY, subquery, UNION, or date functions.

##### Technical Requirements

- Write your queries in a single file: `bookstore_queries.sql`.
- Start the file with a header comment: your name, student ID, assignment number, and date.
- Use **MySQL 8.0+** compatible syntax.
- Each query must be numbered (`-- Query 1`, `-- Query 2`, etc.).
- Use **meaningful column aliases** (e.g., `total_revenue` instead of `SUM(price * quantity)`).
- Use **explicit JOIN syntax** (no comma-separated tables in FROM).
- Do not use `SELECT *` — always specify columns.
- Queries 1–8 should be `SELECT` statements; Query 9 creates a `VIEW` followed by a `SELECT` from it; Query 10 should be a standalone `SELECT`.

#### Deliverables

| File | Description |
|------|-------------|
| `bookstore_queries.sql` | Single SQL file containing all 10 queries with comments and expected output |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| Correctness | 40 | All 10 queries execute without errors and return correct results against the Homework 6 schema |
| Complexity | 25 | Queries demonstrate multi-table JOINs, nested subqueries, aggregate functions, and non-trivial logic |
| Comments | 20 | Every query has a clear description comment and an expected output comment; file header is complete |
| Variety of Techniques | 15 | Good coverage of JOINs, GROUP BY, HAVING, subqueries, views, aggregate functions, and date/string functions |

#### Tips

- **Test incrementally.** Run `bookstore_db.sql` first, then execute each query one at a time.
- **Expected output:** You don't need exact numbers — write a reasonable table showing column names and example rows based on your sample data.
- **NULL handling:** Use `LEFT JOIN` when you want to include rows with no matching data (e.g., customers with no orders). Use `IFNULL()` or `COALESCE()` to replace NULLs with defaults.
- **Subquery types:** Consider `IN`, `EXISTS`, and derived tables (subqueries in `FROM`).
- **VIEW note:** Views are saved queries. Create the view once, then SELECT from it to demonstrate it works.
- Review Session 7 lecture slides on JOINs and subqueries before starting.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- The SQL tab in phpMyAdmin open on your Homework 6 bookstore database.
- One advanced query from your file (a multi-table JOIN or a subquery), selected and ready to run.
- What the query returns, explained in plain English.
- The query run live with no errors.
- A walk-through of 2–3 rows of the result set, reading out what each column means.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 08 — Review & Midterm Exam

📝 **Midterm exam week.** Nothing to submit; the review exercise is optional practice.

| Item | Details |
|---|---|
| Read before class | `ebook/08-review-and-midterm.md` |
| In-class exercise | Save to `week-08/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session08_exercise.php`, `session08_exercise.sql`) — optional |
| Homework | Study guide only — **no submission** |
| Deadline | — |
| Videos | None |
| Full sheets (starter code, expected output) | `exercises/session-08/exercise.md` · `homework/session-08/homework.md` |

### 08.1 In-class exercise (optional practice) → `week-08/exercise/`

#### Learning Objectives
- Build a validated HTML form using PHP (Sessions 1–4 concepts)
- Write SQL queries covering JOINs, aggregates, and filtering (Sessions 5–7 concepts)
- Design a normalized database schema from a requirements description
- Demonstrate readiness for the midterm exam

---

#### Exercise A: PHP Form Review — Registration Form (Required)

##### Task Description

Create a **self-processing** registration form (`session08_exercise.php`) that validates user input and displays either a success message or specific error messages. This reviews: HTML forms, `$_POST`, `isset()`, string functions, and basic validation.

**Validation Rules:**

| Field  | Rule                                                       |
|--------|------------------------------------------------------------|
| Name   | Required; 2–50 characters; letters and spaces only         |
| Email  | Required; must match a valid email format                  |
| Age    | Required; must be an integer between 18 and 100            |
| Gender | Required; must be one of: male, female, other              |

##### Step-by-Step Instructions

1. Create the HTML form with `method="POST"` and no `action` (self-submitting).
2. On form submission (`isset($_POST['register'])`), validate each field.
3. Collect all errors into an `$errors` array.
4. If no errors, display a success panel with the submitted values.
5. If errors exist, display them in a styled error list and re-populate the form fields.
6. Use `trim()`, `htmlspecialchars()` for output sanitization.

##### Self-Check

- [ ] Form submits to itself (no `action` attribute or `action=""`)
- [ ] Empty name triggers "Name is required"
- [ ] Name with 1 character triggers length error
- [ ] Name with numbers triggers "letters and spaces only"
- [ ] Invalid email (e.g., `abc@`) triggers email error
- [ ] Age of 15 triggers range error
- [ ] Age of `abc` triggers "must be a number" error
- [ ] Invalid gender value triggers error
- [ ] Valid submission shows success panel with sanitized output
- [ ] Form fields are re-populated after failed submission

---

#### Exercise B: SQL Review (Required)

##### Task Description

Use the `shop_db` database from Session 7 (run the Session 7 setup script first if needed). Write **three** queries that demonstrate your understanding of JOINs, aggregates, and subqueries.

##### Step-by-Step Instructions

**Query 1 — Users with Orders**

List all customers who have placed at least one order. Show customer name, email, and total number of orders. Sort by order count descending.

```sql
-- Query 1: Customers with orders
-- Expected columns: full_name, email, order_count
-- TODO: Use INNER JOIN or GROUP BY with HAVING
```

**Expected Output:**

| full_name  | email           | order_count |
|------------|-----------------|-------------|
| Emi Hoang  | emi@gmail.com   | 3           |
| An Nguyen  | an@gmail.com    | 2           |
| Binh Tran  | binh@gmail.com  | 2           |
| Chi Le     | chi@gmail.com   | 2           |
| Dung Pham  | dung@gmail.com  | 1           |

**Query 2 — Monthly Revenue**

Show revenue (sum of quantity × unit_price) for each month. Include only delivered or shipped orders.

```sql
-- Query 2: Monthly revenue (delivered + shipped only)
-- Expected columns: month, revenue
-- HINT: JOIN orders → order_items, filter on status, GROUP BY DATE_FORMAT(...)
-- TODO
```

**Query 3 — Top 5 Products by Units Sold**

Find the 5 best-selling products by total quantity sold (across all orders).

```sql
-- Query 3: Top 5 products by quantity sold
-- Expected columns: product_name, total_units_sold
-- HINT: JOIN order_items → products, GROUP BY product, SUM(quantity), ORDER BY ... DESC, LIMIT 5
-- TODO
```

##### Self-Check

- [ ] Query 1 does NOT include Giang Vo (0 orders)
- [ ] Query 2 filters by order status (delivered + shipped only)
- [ ] Query 3 returns exactly 5 rows
- [ ] All queries run without syntax errors

---

#### Exercise C: Database Design Review — Online Course Management (Challenge/Bonus)

##### Task Description

Design a database for an **online course management system** with the following requirements:

- **Users** can be students or instructors (store role).
- **Courses** are created by instructors. Each course has a title, description, price, and creation date.
- **Enrollments** link students to courses with an enrollment date and status (active/completed/dropped).
- **Lessons** belong to a course. Each lesson has a title, content, and position (ordering).
- **Reviews**: Students can leave one review per course (rating 1–5 and a comment).

##### Step-by-Step Instructions

1. Identify the entities and relationships (draw an ER diagram on paper).
2. Write `CREATE TABLE` statements with:
   - Proper primary keys (AUTO_INCREMENT where appropriate)
   - Foreign keys with ON DELETE rules
   - Appropriate data types (DECIMAL for price, ENUM for status/role, TEXT for content)
   - UNIQUE constraint on (student_id, course_id) in reviews (one review per student per course)
3. Write INSERT statements to add sample data (2 instructors, 3 students, 2 courses, 4 enrollments, 4 lessons, 3 reviews).
4. Write these verification queries:
   - List all students enrolled in a specific course
   - Show average rating for each course
   - List courses with their lesson count

##### Self-Check

- [ ] `users.role` is ENUM with 'student' and 'instructor'
- [ ] `courses.instructor_id` FK references `users(id)`
- [ ] `enrollments` has FK to both `users` and `courses`
- [ ] `reviews` has a UNIQUE constraint on `(student_id, course_id)`
- [ ] `lessons.position_order` allows proper lesson ordering
- [ ] Sample data is sufficient to test all three verification queries
- [ ] All tables use InnoDB engine

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and runs without errors | 4 | ☐ |
| **Exercise B** submitted and queries run correctly | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if files load, display expected output, and use required features
- Deduct 2 pts if file does not run (syntax errors, wrong file name)
- Deduct 1 pt if output is incomplete or missing key requirements

### 08.2 Homework 08 (study guide, no submission) → `week-08/homework/`

#### Overview

There is **no graded homework** this week. Session 8 is dedicated to **midterm review and exam preparation**. This document serves as your **study guide** to help you review all material from Sessions 1–7. Use it as a checklist to ensure you are fully prepared.

#### Study Guide Checklist

##### Session 1 — Introduction to Web Development & PHP Basics
- [ ] Understand the client-server model and HTTP request/response cycle
- [ ] Explain the difference between HTML, CSS, JavaScript, and PHP (front-end vs. back-end)
- [ ] Set up a local development environment (XAMPP/WAMP, browser, text editor)
- [ ] Write a basic PHP script embedded in HTML (`<?php ... ?>`)
- [ ] Use `echo` and `print` for output
- [ ] Understand PHP file extensions (`.php`) and how the server processes them

##### Session 2 — PHP Variables, Data Types, and Operators
- [ ] Declare and use variables (`$variable`) — PHP is loosely typed
- [ ] Know all PHP data types: `string`, `int`, `float`, `bool`, `array`, `object`, `NULL`
- [ ] Use type casting and type juggling
- [ ] Use arithmetic, assignment, comparison, logical, and string concatenation (`.`) operators
- [ ] Understand operator precedence
- [ ] Use `var_dump()` and `print_r()` for debugging

##### Session 3 — Control Structures
- [ ] Write `if`, `elseif`, `else` statements
- [ ] Write `switch` statements with `break` and `default`
- [ ] Write `for`, `while`, `do-while`, and `foreach` loops
- [ ] Use `break` and `continue` to control loop execution
- [ ] Use nested control structures
- [ ] Understand truthy and falsy values in PHP

##### Session 4 — Functions and Arrays
- [ ] Define and call user-defined functions with parameters and return values
- [ ] Understand variable scope (`local`, `global`, `static`)
- [ ] Use `global` keyword and `$GLOBALS` superglobal
- [ ] Create indexed arrays, associative arrays, and multidimensional arrays
- [ ] Use array functions: `count()`, `sort()`, `array_push()`, `array_merge()`, `in_array()`, `array_key_exists()`, `array_search()`, `explode()`, `implode()`
- [ ] Iterate over arrays with `foreach` (both indexed and associative)
- [ ] Know built-in PHP functions for strings, math, and dates

##### Session 5 — Form Handling and Superglobals
- [ ] Create HTML forms with various input types (text, select, checkbox, radio, textarea)
- [ ] Use `$_GET` and `$_POST` to retrieve form data
- [ ] Understand the difference between GET and POST methods
- [ ] Use `$_SERVER` to access server/environment information
- [ ] Use `$_SESSION` to maintain state across pages (`session_start()`, `$_SESSION[...]`)
- [ ] Use `$_COOKIE` for client-side storage (`setcookie()`)
- [ ] Validate and sanitize user input (e.g., `htmlspecialchars()`, `trim()`, `empty()`)
- [ ] Understand basic form security concerns (XSS, input validation)

##### Session 6 — Database Design
- [ ] Explain relational database concepts (tables, rows, columns, keys)
- [ ] Identify and implement relationships: 1:1, 1:N, M:N
- [ ] Draw Entity-Relationship Diagrams (ERDs)
- [ ] Apply normalization (1NF, 2NF, 3NF) — identify violations and fix them
- [ ] Write `CREATE TABLE` with `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`
- [ ] Understand `ON DELETE` and `ON UPDATE` actions (`CASCADE`, `SET NULL`, `RESTRICT`)
- [ ] Choose appropriate data types (`INT`, `VARCHAR`, `TEXT`, `DECIMAL`, `DATE`, `ENUM`)

##### Session 7 — Advanced SQL
- [ ] Write `SELECT` queries with `WHERE`, `ORDER BY`, `LIMIT`
- [ ] Use all JOIN types: `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `CROSS JOIN`
- [ ] Write multi-table JOINs (3+ tables)
- [ ] Use aggregate functions: `COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`
- [ ] Group results with `GROUP BY` and filter groups with `HAVING`
- [ ] Write subqueries in `WHERE`, `FROM`, and `SELECT` clauses
- [ ] Create and use `VIEW`s
- [ ] Use date functions: `NOW()`, `CURDATE()`, `DATE_FORMAT()`, `YEAR()`, `MONTH()`
- [ ] Use string functions: `CONCAT()`, `SUBSTRING()`, `UPPER()`, `LOWER()`, `TRIM()`

#### Recommended Practice Exercises

1. **PHP Coding Challenges** — Go to [phpexercises.com](https://phpexercises.com/) or similar sites and solve at least 10 exercises covering variables, arrays, functions, and control structures.

2. **SQL Practice** — Write queries for these scenarios using the Homework 6 bookstore database:
   - Find the top 3 best-selling books by revenue.
   - List all customers who have never placed an order.
   - Find authors who have written books in more than 2 categories.
   - Calculate the average order total per customer.
   - List all books that have never been reviewed.

3. **Database Design Practice** — Design an ERD for a **University Course Registration System** with tables for students, courses, professors, departments, enrollments, and grades. Normalize to 3NF.

4. **Mini Project** — Build a simple PHP page that:
   - Displays an HTML form to collect a user's name, age, and favorite programming language.
   - Validates that all fields are filled and age is a positive number.
   - Stores the data in `$_SESSION` and displays a personalized greeting.
   - Uses a `switch` statement to show a fun fact based on the chosen language.

5. **Flashcard Review** — Create flashcards for key terms: 3NF, foreign key, aggregate function, superglobal, `$_POST` vs `$_GET`, `INNER JOIN` vs `LEFT JOIN`, `GROUP BY` vs `WHERE`.

#### Tips

- **Don't memorize — understand.** The exam tests whether you can *apply* concepts, not just recall definitions.
- **Practice writing code by hand.** On the exam you will write code on paper without syntax highlighting or auto-complete.
- **Focus on common mistakes:** Forgetting `;` or `}` in PHP, mixing up `=` (assignment) and `==` (comparison), forgetting `session_start()`, using `WHERE` instead of `HAVING` for aggregate filters.
- **Time management:** Read all questions first, answer the ones you're confident about, then return to harder ones.
- Revisit your Homework 1–7 submissions and make sure you understand any corrections.

#### Midterm exam format

See [Part 9](#part-9--exams) of this guide. The exam is in **Week 8**; if an older sheet says "Session 9", Week 8 is correct.

---

## Week 09 — Error Handling and Debugging

➡️ After the midterm — same repo, folder and video rules; graded under the end-of-course components.

| Item | Details |
|---|---|
| Read before class | `ebook/09-error-handling-and-debugging.md` |
| In-class exercise | Save to `week-09/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session09_exercise.php`) |
| Homework | Save to `week-09/homework/` — `calculator.php` |
| Deadline | Exercise 09 and Homework 09: **Sunday 23:59 of Week 10** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W09 \| Exercise \| ...` and `INS3064 \| W09 \| Homework 09 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-09/exercise.md` · `homework/session-09/homework.md` |

### 09.1 In-class exercise → `week-09/exercise/`

#### Learning Objectives
- Use `try-catch-finally` blocks to handle runtime errors gracefully
- Create and throw custom exception classes for domain-specific errors
- Implement a simple file-based error logger with log levels
- Display user-friendly error messages while logging technical details

---

#### Exercise A: Safe Form Processing with Try-Catch (Required)

##### Task Description

Wrap a registration form processor in a `try-catch` block so that any unexpected error during processing is caught and a friendly message is displayed to the user. This exercise simulates a real-world scenario where form data is processed, and errors can occur at multiple steps (validation, duplicate checking, saving).

##### Step-by-Step Instructions

1. Create a registration form with fields: `username`, `email`, `password`, `confirm_password`.
2. On submission, wrap the entire processing logic in a `try` block.
3. Perform validation and throw an `Exception` with a descriptive message for each failure:
   - Empty fields → `"All fields are required."`
   - Password < 8 characters → `"Password must be at least 8 characters."`
   - Passwords don't match → `"Passwords do not match."`
   - Invalid email → `"Please enter a valid email address."`
4. Simulate a "duplicate username" check: if username is `"admin"`, throw an `Exception` with `"Username 'admin' is already taken."`.
5. Simulate a "database save" step: if username starts with `"error_"`, throw an `Exception` with `"Failed to save user to database."`.
6. On success, display a green success panel.
7. Use `catch (Exception $e)` to display the error message to the user.
8. Use `finally` to always log "Processing attempt completed" to the page.

##### Self-Check

- [ ] Empty submission shows "All fields are required."
- [ ] Invalid email shows email error
- [ ] Password "123" shows length error
- [ ] Mismatched passwords show match error
- [ ] Username "admin" shows "already taken"
- [ ] Username "error_test" shows database save error
- [ ] Valid input shows green success panel
- [ ] Log panel always appears (the `finally` block runs)
- [ ] Form fields re-populate after failed submission

---

#### Exercise B: Custom Exceptions (Required)

##### Task Description

Create **two custom exception classes** — `ValidationException` and `DatabaseException` — then use them in a simulated user registration controller. This demonstrates how real applications use different exception types to handle different categories of errors differently.

##### Step-by-Step Instructions

1. Create `ValidationException` that extends `Exception`:
   - Add a property `$errors` (array of field-level errors)
   - Override the constructor to accept the errors array
   - Add a method `getErrors(): array`
2. Create `DatabaseException` that extends `Exception`:
   - Add a property `$query` (the SQL that failed)
   - Override the constructor to accept message and query string
   - Add a method `getQuery(): string`
3. Create a `UserRegistrationController` class with methods:
   - `validate(array $data): void` — validates input, throws `ValidationException` with an errors array
   - `saveToDatabase(array $data): void` — simulates saving, throws `DatabaseException` if username starts with `"db_error_"`
   - `register(array $data): string` — calls validate then save, returns success message
4. In the main script, call `$controller->register($_POST)` inside a `try-catch` that catches each exception type separately.

##### Self-Check

- [ ] `ValidationException` stores an array of field-level errors
- [ ] `getErrors()` returns the errors array
- [ ] `DatabaseException` stores the failed SQL query
- [ ] `getQuery()` returns the query string
- [ ] `catch (ValidationException $e)` is caught separately from `catch (DatabaseException $e)`
- [ ] Empty submission triggers ValidationException with multiple field errors
- [ ] Username "db_error_test" triggers DatabaseException
- [ ] Valid data returns the success message
- [ ] The catch-all `Exception` block handles any other unexpected errors

---

#### Exercise C: Error Logger (Challenge/Bonus)

##### Task Description

Build a reusable `ErrorLogger` class that writes log entries to a file with **log levels** (INFO, WARNING, ERROR) and timestamps. Integrate it with the registration form from Exercise A to log all processing events.

##### Step-by-Step Instructions

1. Create an `ErrorLogger` class with:
   - Constructor that accepts a log file path (default: `app.log`)
   - Methods: `info(string $message)`, `warning(string $message)`, `error(string $message)`
   - Private method `write(string $level, string $message)` that:
     - Formats the entry: `[2024-11-15 14:30:22] [INFO] User registered: nguyen_an`
     - Appends to the log file using `file_put_contents()` with `FILE_APPEND`
     - Creates the log directory if it doesn't exist
2. Integrate the logger with Exercise A's form processing:
   - Log INFO when processing starts
   - Log WARNING for validation failures
   - Log ERROR for simulated database failures
   - Log INFO on successful registration
3. Display the last 5 log entries at the bottom of the page.

##### Self-Check

- [ ] `ErrorLogger` constructor creates the `logs/` directory if missing
- [ ] `write()` formats entries with timestamp and level
- [ ] `write()` appends to the file (does not overwrite)
- [ ] `info()`, `warning()`, `error()` are public convenience methods
- [ ] `getRecentLogs()` returns the last N lines
- [ ] Validation failures are logged as WARNING
- [ ] Database failures are logged as ERROR
- [ ] Successful registration is logged as INFO
- [ ] Log entries are color-coded in the HTML display
- [ ] Log file grows with each submission (check `logs/app.log`)

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and runs without errors | 4 | ☐ |
| **Exercise B** submitted and runs without errors | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if file loads, displays expected output, and uses try-catch correctly
- Deduct 2 pts if file does not run (syntax errors)
- Deduct 1 pt if error handling is incomplete or missing key requirements

### 09.2 Homework 09 → `week-09/homework/`

#### Overview

Build a **Robust Calculator** web application in PHP that demonstrates comprehensive error handling and debugging practices. The calculator accepts two numbers and an arithmetic operator from a user, performs the calculation, and handles every possible error gracefully — including division by zero, invalid operators, and non-numeric input. All errors are logged to a file, and the user sees friendly messages. The app also maintains a session-based calculation history.

#### Requirements

##### Functional Requirements

1. **Input Form**
   - An HTML form with fields for: first number, operator (dropdown: `+`, `-`, `*`, `/`, `%`, `**`), and second number.
   - The form submits to itself (same file, `calculator.php`) using the POST method.
   - Preserve entered values in the form after submission (sticky form).

2. **Calculation & Output**
   - Display the full expression and result (e.g., `10 / 3 = 3.3333`).
   - Format the result to 4 decimal places for division; show integers for other operations.
   - Display a "Calculate" button and a "Clear History" button.

3. **Error Handling** — Handle the following errors gracefully using `try-catch` with **custom exception classes**:

   | Error Condition | Exception Class | Example Input |
   |-----------------|-----------------|---------------|
   | Non-numeric input for either number | `InvalidInputException` | `"abc" + 5` |
   | Invalid or unsupported operator | `InvalidOperatorException` | `5 & 3` |
   | Division by zero | `DivisionByZeroException` | `10 / 0` |
   | Modulo by zero | `DivisionByZeroException` | `10 % 0` |
   | Result exceeds PHP's integer/float limits (overflow) | `OverflowException` | `99999 ** 99999` |
   | Any unexpected error | Generic catch block | — |

4. **Custom Exception Classes**
   - Define three custom exception classes in the same file:
     - `DivisionByZeroException extends Exception`
     - `InvalidOperatorException extends Exception`
     - `InvalidInputException extends Exception`
   - Each custom exception should accept a user-friendly message.

5. **Error Logging**
   - Every caught error must be logged to a file called `calculator_errors.log` (in the same directory).
   - Log format: `[YYYY-MM-DD HH:MM:SS] ExceptionType: message | Input: "a op b" | IP: user_ip`
   - Use `error_log()` or manual file writing (`file_put_contents` with `FILE_APPEND`).
   - The log file must NOT be directly accessible from the web (add a `.htaccess` or place it outside web root, OR use a `.log` extension which is usually not served).

6. **User-Friendly Error Display**
   - Do NOT show raw PHP errors or stack traces to the user.
   - Display a styled error box (CSS) with a clear message explaining what went wrong and how to fix it.
   - Use different colors: green for success, red for errors, yellow for warnings.

7. **Session-Based Calculation History**
   - Store every successful calculation in `$_SESSION` as an array of records: `{ expression, result, timestamp }`.
   - Display the history below the calculator as an HTML table (most recent first).
   - The "Clear History" button should reset the session history.
   - Use `session_start()` at the top of the file.

##### Technical Requirements

- Everything must be in a **single file**: `calculator.php` (PHP, HTML, and inline CSS are acceptable).
- Use `$_SERVER['REQUEST_METHOD']` to check if the form was submitted.
- Use `filter_input()` or manual validation for input sanitization.
- No external libraries or frameworks.
- The file must run without warnings or notices (`error_reporting(E_ALL)` at the top for development; handle all cases so nothing triggers).
- Include a file header comment with your name, student ID, and date.

#### Deliverables

| File | Description |
|------|-------------|
| `calculator.php` | Complete single-file application with form, calculation logic, custom exceptions, error logging, session history, and inline CSS |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| Error Handling | 35 | All 5 error conditions caught and handled correctly; no unhandled exceptions reach the user; form gracefully handles every edge case |
| Custom Exceptions | 25 | Three custom exception classes defined and thrown appropriately; clear separation between error types; proper use of try-catch-catch-catch structure |
| Logging | 20 | All errors logged to file with correct format (timestamp, type, message, input, IP); log file is append-only and not publicly accessible |
| Session History | 10 | History correctly stored in session, displayed in reverse chronological order, and clearable; persists across page reloads |
| UI & Usability | 10 | Clean, readable form layout; color-coded success/error messages; sticky form preserves input; responsive styling |

#### Tips

- **Start with the custom exceptions.** Define them at the top of the file, then build the calculation logic around them.
- **Validate early, fail fast.** Check input types first, then operator validity, then math-specific errors (division by zero, overflow). Throw the first error you encounter.
- **Overflow detection:** After calculating, check if the result is `INF` or `NAN` using `is_infinite()` and `is_nan()`.
- **Sticky form:** After the form is submitted, echo the submitted values back into the `value` attribute of each input and the `selected` attribute of the correct `<option>`.
- **Log file path:** Use `__DIR__ . '/calculator_errors.log'` to write next to the script regardless of the working directory.
- **Session note:** `session_start()` must be called before any output. Place it at the very top of the file, even before `<!DOCTYPE>`.
- Review Session 9 lecture slides on exception handling and error logging before starting.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your calculator running in the browser.
- Error case 1 live (e.g., `10 / 0`) showing the friendly error message.
- Error case 2 live (invalid operator or non-numeric input) showing its friendly message.
- Which custom exception class handles each error — point at the classes in your code.
- (Bonus) The error log file or the session calculation history on screen.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 10 — PHP with MySQL

➡️ After the midterm — same repo, folder and video rules; graded under the end-of-course components.

| Item | Details |
|---|---|
| Read before class | `ebook/10-php-with-mysql.md` |
| In-class exercise | Save to `week-10/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session10_exercise.php`) |
| Homework | Save to `week-10/homework/` — `contact_manager/` |
| Deadline | Exercise 10 and Homework 10: **Sunday 23:59 of Week 11** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W10 \| Exercise \| ...` and `INS3064 \| W10 \| Homework 10 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-10/exercise.md` · `homework/session-10/homework.md` |

### 10.1 In-class exercise → `week-10/exercise/`

#### Learning Objectives
- Connect to MySQL using PDO with proper error handling
- Use prepared statements to prevent SQL injection
- Implement full CRUD operations (Create, Read, Update, Delete) on a products table
- Add pagination and search functionality to a product listing

---

#### Setup

Run this SQL script in MySQL before starting the exercises. It creates the `store_db` database and a `products` table with sample data.

```sql
-- Session 10 — Setup: store_db

DROP DATABASE IF EXISTS store_db;
CREATE DATABASE store_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE store_db;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INT DEFAULT 0,
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, description, price, stock, category) VALUES
('Laptop Pro 15',      '15-inch laptop with 16GB RAM',     1299.99, 10, 'Electronics'),
('Wireless Mouse',      'Ergonomic Bluetooth mouse',         29.99, 150, 'Electronics'),
('USB-C Hub',           '7-in-1 USB-C adapter',              45.00,  80, 'Electronics'),
('PHP & MySQL Book',    'Learning PHP, MySQL & JavaScript',  39.99,  50, 'Books'),
('JavaScript Guide',    'Modern JavaScript from the start',  34.99,  45, 'Books'),
('SQL Cookbook',         'Query solutions and techniques',    49.99,  30, 'Books'),
('Standing Desk',       'Electric height-adjustable desk',  399.99,  15, 'Furniture'),
('Office Chair',        'Ergonomic mesh back chair',        249.99,  25, 'Furniture'),
('Monitor 27"',         '4K IPS display',                   349.99,  20, 'Electronics'),
('Keyboard Mechanical', 'Cherry MX Blue switches',           79.99,  60, 'Electronics'),
('Notebook A5',         'Dotted journal notebook',            9.99, 200, 'Stationery'),
('Pen Set',             'Premium ballpoint pens (12-pack)',  14.99, 120, 'Stationery'),
('Desk Lamp',           'LED desk lamp with dimmer',          35.00,  40, 'Furniture'),
('Webcam HD',           '1080p USB webcam',                   59.99,  35, 'Electronics'),
('Backpack',            'Laptop backpack 15.6"',              45.00,  70, 'Accessories');
```

**Database connection settings** (use throughout):

```php
$host = 'localhost';
$dbname = 'store_db';
$username = 'root';
$password = '';  // Update if your MySQL has a password
```

---

#### Exercise A: Connect & Read (Required)

##### Task Description

Establish a PDO connection to the `store_db` database, fetch all products, and display them in a styled HTML table. This exercise focuses on the fundamentals: PDO connection, `try-catch` for connection errors, `query()` or `prepare()->execute()`, and `fetchAll()`.

##### Step-by-Step Instructions

1. Create a PDO connection inside a `try-catch` block.
2. Set `PDO::ATTR_ERRMODE` to `PDO::ERRMODE_EXCEPTION`.
3. Set `PDO::ATTR_DEFAULT_FETCH_MODE` to `PDO::FETCH_ASSOC`.
4. Query all products ordered by `name` ascending.
5. Display results in an HTML table with columns: ID, Name, Price, Stock, Category.
6. Format prices with `number_format($price, 2)`.
7. Show "No products found" if the result set is empty.

##### Self-Check

- [ ] PDO connection is inside `try-catch`
- [ ] `ERRMODE_EXCEPTION` is set
- [ ] `FETCH_ASSOC` is used
- [ ] Products are sorted by name
- [ ] Prices are formatted with 2 decimal places
- [ ] HTML output is escaped with `htmlspecialchars()`
- [ ] Database error shows a friendly message (not the raw PDO error)

---

#### Exercise B: Full CRUD (Required)

##### Task Description

Build a complete CRUD application for the `products` table in a **single file** (`session10_exercise.php`). The page routes between different actions using a `$_GET['action']` parameter. **All database queries must use prepared statements.**

##### Step-by-Step Instructions

**Routing logic (at the top of the file):**

```
?action=list     → Show all products (default)
?action=add      → Show add form (GET) / Process add (POST)
?action=edit     → Show edit form (GET) / Process update (POST)
?action=delete   → Process delete (POST only)
```

**Step 1 — List (Read)**
- Fetch all products from the database.
- Display in an HTML table.
- Add "Edit" and "Delete" links/buttons per row.

**Step 2 — Add (Create)**
- Show a form with fields: `name`, `description`, `price`, `stock`, `category`.
- On POST, validate inputs, then insert using a **prepared statement** with named placeholders.
- Redirect back to the list after successful insert.

**Step 3 — Edit (Update)**
- Pre-fill the form with the existing product data (fetch by `id` using a prepared statement).
- On POST, validate inputs, then update using a **prepared statement**.
- Redirect back to the list after successful update.

**Step 4 — Delete**
- Accept only POST requests (not GET — this prevents accidental deletes from link crawlers).
- Delete by `id` using a **prepared statement**.
- Redirect back to the list after successful delete.

##### Self-Check

- [ ] List page shows all products with Edit and Delete buttons
- [ ] Add form submits via POST, inserts with prepared statement, redirects to list
- [ ] Edit form pre-fills with existing data, updates with prepared statement
- [ ] Delete uses POST (not GET) and confirms before deleting
- [ ] All queries use **prepared statements** with named placeholders (`:name`, `:id`, etc.)
- [ ] No raw user input is concatenated into SQL strings
- [ ] HTML output is escaped with `htmlspecialchars()`
- [ ] Price validation ensures value > 0
- [ ] Name validation ensures not empty

---

#### Exercise C: Pagination & Search (Challenge/Bonus)

##### Task Description

Enhance the product list from Exercise B by adding **pagination** (10 products per page) and a **search by name** feature. Both features must use prepared statements to prevent SQL injection.

##### Step-by-Step Instructions

**Step 1 — Search Form**

Add a search input above the product table. The search term filters products by name using `LIKE '%term%'`. The search term must be passed as a prepared statement parameter — **never** concatenated into the SQL string.

**Step 2 — Pagination**

- Determine the current page from `$_GET['page']` (default: 1).
- Count total matching products (use a separate COUNT query with the same WHERE clause).
- Calculate total pages: `ceil($total / $perPage)` where `$perPage = 10`.
- Use `LIMIT :offset, :perPage` in the fetch query.
- Display Previous / page numbers / Next links below the table.
- Preserve the search term in pagination links.

**Step 3 — Display**

Show: "Showing X–Y of Z products" above the table.

##### Self-Check

- [ ] 10 products shown per page (adjust `$perPage` to test with 3–5)
- [ ] Page 2 shows products 11–15
- [ ] Searching "book" returns 3 results (products with "Book" or "Cookbook" in name)
- [ ] Search term is preserved when clicking pagination links
- [ ] "Clear" link removes the search filter
- [ ] "Showing X–Y of Z" text updates correctly
- [ ] Previous/Next links only appear when applicable
- [ ] Current page number is highlighted
- [ ] Search uses prepared statement (search term bound as parameter)
- [ ] LIMIT and OFFSET use prepared statement parameters with `PDO::PARAM_INT`
- [ ] No SQL injection possible through the search field

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and runs without errors | 4 | ☐ |
| **Exercise B** submitted and CRUD works | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if PDO connection works, CRUD operations function, prepared statements used
- Deduct 2 pts if file does not run or uses string concatenation in SQL
- Deduct 1 pt if CRUD is incomplete or missing pagination/search

### 10.2 Homework 10 → `week-10/homework/`

#### Overview

Build a **Contact Manager** web application using PHP and MySQL with full CRUD (Create, Read, Update, Delete) functionality. This assignment brings together database design, SQL queries, PHP database connectivity (PDO), form handling, session management, and basic web UI into a single cohesive project.

#### Requirements

##### Functional Requirements

1. **Database Setup**
   - Create a MySQL database named `contact_manager`.
   - Create a `contacts` table with the following columns:

     | Column | Type | Constraints |
     |--------|------|-------------|
     | `id` | INT | PRIMARY KEY, AUTO_INCREMENT |
     | `name` | VARCHAR(100) | NOT NULL |
     | `email` | VARCHAR(150) | UNIQUE |
     | `phone` | VARCHAR(20) | |
     | `group_name` | VARCHAR(50) | DEFAULT 'General' (e.g., Family, Friends, Work, General) |
     | `notes` | TEXT | |
     | `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP |
     | `updated_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP |

   - Include a `setup.sql` file with `CREATE DATABASE`, `CREATE TABLE`, and at least 5 sample `INSERT` statements.

2. **List Page** (`index.php`)
   - Display all contacts in a sortable HTML table with columns: Name, Email, Phone, Group, Created At, Actions (Edit | Delete).
   - Show the total number of contacts at the top.
   - Include a **search bar** that filters contacts by name or email (search-as-you-type is optional; a form submit is sufficient).
   - Include an "Add New Contact" button/link.
   - Highlight rows alternately (zebra striping) using CSS.

3. **Add Contact** (`add.php`)
   - Display a form to create a new contact with fields: Name (required), Email (must be valid and unique), Phone, Group (dropdown: Family, Friends, Work, Other, General), Notes (textarea).
   - Validate all inputs server-side:
     - Name cannot be empty.
     - Email must be a valid format (`filter_var` with `FILTER_VALIDATE_EMAIL`).
     - Email must be unique (check database before inserting).
   - On success: redirect to `index.php` with a **success flash message** (e.g., "Contact added successfully!").
   - On failure: redisplay the form with error messages and previously entered values (sticky form).

4. **Edit Contact** (`edit.php`)
   - Load the existing contact data by `id` from the query string.
   - Pre-fill the form with current values.
   - Same validation rules as Add.
   - On success: redirect to `index.php` with a success flash message.
   - On failure: redisplay the form with error messages.
   - If the `id` does not exist, show a "Contact not found" message and a link back.

5. **Delete Contact** (`delete.php`)
   - Accept the contact `id` via GET request.
   - Display a **confirmation page** showing the contact details and asking "Are you sure you want to delete this contact?"
   - Only perform the deletion on POST confirmation (to prevent accidental deletions via link crawling).
   - On success: redirect to `index.php` with a success flash message.

6. **Flash Messages**
   - Use `$_SESSION` to store one-time messages (success, error, warning).
   - Display flash messages at the top of the page with appropriate CSS styling (green for success, red for error).
   - Clear the flash message after displaying it once.

##### Technical Requirements

7. **Database Connection** (`config.php`)
   - Use **PDO** (not `mysqli`) for all database operations.
   - Set PDO error mode to `ERRMODE_EXCEPTION`.
   - Set `ATTR_DEFAULT_FETCH_MODE` to `FETCH_ASSOC`.
   - Store connection parameters (host, dbname, user, pass) as constants.
   - Use a singleton pattern or a simple `$pdo` variable shared across files.

8. **Security**
   - Use **prepared statements** with named placeholders (`:name`) or positional placeholders (`?`) for ALL database queries. No string concatenation of user input into SQL.
   - Use `htmlspecialchars()` when outputting user data to HTML (prevent XSS).
   - Validate and sanitize all inputs before using them.
   - Use `filter_input()` where appropriate.

9. **Code Organization**
   - Separate concerns: `config.php` (connection), `index.php` (list), `add.php` (create), `edit.php` (update), `delete.php` (destroy), `style.css` (presentation).
   - Use a consistent page layout: include a common header and footer in each page (you can use `include` or inline them).
   - Meaningful variable names, consistent indentation, and file header comments.

10. **CSS Styling** (`style.css`)
    - Clean, readable design — no need for a CSS framework, but the app should look polished.
    - Style the table, forms, buttons, navigation, flash messages, and confirmation dialog.
    - Use a consistent color scheme and readable font.
    - The layout should work on both desktop and basic mobile (simple responsive design).

#### Deliverables

| File | Description |
|------|-------------|
| `contact_manager/setup.sql` | SQL file to create the database, table, and sample data |
| `contact_manager/config.php` | PDO database connection configuration |
| `contact_manager/index.php` | List page with search and table display |
| `contact_manager/add.php` | Add new contact form and processing |
| `contact_manager/edit.php` | Edit existing contact form and processing |
| `contact_manager/delete.php` | Delete confirmation and processing |
| `contact_manager/style.css` | CSS stylesheet for all pages |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| CRUD Functionality | 35 | All four operations (Create, Read, Update, Delete) work correctly; list displays all contacts; forms validate properly; redirects after actions |
| Security (Prepared Statements) | 25 | ALL database queries use PDO prepared statements; no raw user input in SQL; htmlspecialchars used on output; proper input validation |
| User Experience (UX) | 20 | Flash messages for all actions; sticky forms on validation errors; confirmation before delete; clean layout; responsive design; helpful error messages |
| Search | 10 | Search by name or email works correctly; search term is preserved in the input after submission; uses prepared statements |
| Code Organization | 10 | Logical file structure; config.php separation; consistent coding style; comments; reusable header/footer; no code duplication |

#### Tips

- **Start with `setup.sql` and `config.php`.** Get the database running and connected before building any pages.
- **PDO connection pattern:**
  ```php
  try {
      $pdo = new PDO("mysql:host=localhost;dbname=contact_manager;charset=utf8mb4", "root", "");
      $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
      $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
  } catch (PDOException $e) {
      die("Database connection failed: " . $e->getMessage());
  }
  ```
- **Prepared statement pattern:**
  ```php
  $stmt = $pdo->prepare("SELECT * FROM contacts WHERE name LIKE :search OR email LIKE :search");
  $stmt->execute(['search' => '%' . $search . '%']);
  $contacts = $stmt->fetchAll();
  ```
- **Flash messages:** Set `$_SESSION['message']` and `$_SESSION['message_type']` after each action. In your header, display the message and then `unset()` both session keys.
- **Delete pattern:** `delete.php` should check `$_SERVER['REQUEST_METHOD']`. On GET, show confirmation. On POST, perform deletion.
- **Testing:** Test every edge case: empty form submission, duplicate email, editing a non-existent ID, deleting while someone else is viewing the list.
- Review Session 10 lecture slides on PDO and prepared statements before starting.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your Contact Manager running in the browser.
- Adding one new contact live and seeing it appear in the list.
- Editing that contact live and seeing the change saved.
- Deleting that contact live and confirming it is gone.
- The PDO prepared statements in your code behind all three operations.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 11 — Programming Techniques

➡️ After the midterm — same repo, folder and video rules; graded under the end-of-course components.

| Item | Details |
|---|---|
| Read before class | `ebook/11-programming-techniques.md` |
| In-class exercise | Save to `week-11/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session11_exercise.php` (and related files)) |
| Homework | Save to `week-11/homework/` — `contact_manager/` |
| Deadline | Exercise 11 and Homework 11: **Sunday 23:59 of Week 12** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W11 \| Exercise \| ...` and `INS3064 \| W11 \| Homework 11 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-11/exercise.md` · `homework/session-11/homework.md` |

### 11.1 In-class exercise → `week-11/exercise/`

#### Learning Objectives

- Create and use PHP classes with properties, methods, and constructors
- Implement inheritance by extending a base class
- Define and implement interfaces and abstract classes
- Apply the MVC (Model–View–Controller) pattern to organise PHP code
- Use `require` / `include` to compose an application from separate files

---

#### Exercise A: Product Model Class (Required)

##### Task Description

You are building the data layer for the Campus Club Hub project. Instead of writing raw PDO queries on every page, you will create a **reusable Model class** that handles database operations, then extend it into a **ProductModel** that adds validation.

Build two classes:

| Class | File | Purpose |
|-------|------|---------|
| `Model` | `model.php` | Base class — holds the PDO connection and generic CRUD methods |
| `ProductModel` | `product_model.php` | Extends `Model` — adds product-specific validation |

##### Step-by-Step Instructions

1. Create a file called `model.php` and define the `Model` class:
   - Add a `protected` property `$pdo` (the database connection).
   - Add a `protected` property `$table` (the table name, set by child classes).
   - The constructor accepts a PDO instance and stores it in `$pdo`.
   - Implement these methods:
     - `findAll()` — returns all rows from `$table` (`SELECT *`).
     - `findById(int $id)` — returns one row by primary key, or `false` if not found.
     - `create(array $data)` — inserts a new row; `$data` is an associative array `[column => value]`. Use prepared statements. Return the last insert ID.
     - `update(int $id, array $data)` — updates an existing row by ID. Return `true` on success.
     - `delete(int $id)` — deletes a row by ID. Return `true` on success.

2. Create a file called `product_model.php` and define `ProductModel extends Model`:
   - Set `$table = 'products'` in the constructor (call `parent::__construct`).
   - Add a method `validate(array $data)` that checks:
     - `name` must not be empty (trim whitespace first).
     - `price` must be a positive number.
     - `stock` must be a non-negative integer.
   - Return an array of error strings (empty array = valid).
   - Override `create()` — call `validate()` first; if there are errors, throw an `InvalidArgumentException`. Otherwise call `parent::create()`.
   - Override `update()` — same validation logic before calling `parent::update()`.

3. Create a file called `session11_exercise.php` that tests your classes:
   - Create a PDO connection to a database of your choice (you may use `test_db`).
   - Instantiate `ProductModel` and test `findAll()`, `create()`, `findById()`, `update()`, and `delete()`.
   - Catch any `InvalidArgumentException` from validation and display the errors.

##### Self-Check

- [ ] `Model::__construct` stores the PDO instance and child classes set `$table`
- [ ] `findAll()` and `findById()` use prepared statements
- [ ] `create()` builds the INSERT query from array keys dynamically
- [ ] `update()` builds the UPDATE query from array keys dynamically
- [ ] `ProductModel::validate()` returns an array of error strings
- [ ] `ProductModel::create()` throws `InvalidArgumentException` on validation failure
- [ ] All database queries use prepared statements (no string concatenation of values)

---

#### Exercise B: MVC Mini Project (Required)

##### Task Description

Reorganise the product listing into a proper **MVC structure** with separate folders for Models, Views, and Controllers, plus a simple Router that maps URLs to controller actions.

Create the following folder structure:

```
mvc_app/
├── index.php              ← Entry point (front controller + router)
├── controllers/
│   └── ProductController.php
├── models/
│   └── Product.php
├── views/
│   ├── layout.php         ← Shared HTML header/footer
│   ├── product_list.php   ← Product listing page
│   └── product_detail.php ← Single product page
└── config.php             ← Database connection
```

##### Step-by-Step Instructions

1. Create the folder structure above.

2. Create `config.php`:
   - Establish a PDO connection to a database (e.g., `mvc_store`).
   - Create a `products` table if it doesn't exist and insert 3–5 sample products.

3. Create `models/Product.php`:
   - Define a `Product` class with a PDO property.
   - Methods: `getAll()` returns all products, `getById(int $id)` returns one product or `null`.

4. Create `views/layout.php`:
   - Outputs the HTML `<!DOCTYPE>`, `<head>` with a `<title>` and basic CSS, a `<nav>` bar, and opens `<body>`.
   - Accept a `$pageTitle` variable for the `<title>`.
   - Include a closing footer at the bottom.

5. Create `views/product_list.php`:
   - Receives a `$products` array.
   - Displays each product in a card layout (name, price, "View Details" link).
   - The link points to `index.php?action=detail&id=X`.

6. Create `views/product_detail.php`:
   - Receives a `$product` array (or `null`).
   - Displays the product name, price, stock, and a "Back to list" link.
   - If `$product` is `null`, show a "Product not found" message.

7. Create `controllers/ProductController.php`:
   - Define a `ProductController` class.
   - Constructor receives the PDO connection and creates a `Product` model.
   - Method `list()` — fetches all products, includes the layout and list view.
   - Method `detail(int $id)` — fetches one product, includes the layout and detail view.

8. Create `index.php` (the Router):
   - Read `$_GET['action']` (default `'list'`).
   - Based on the action, call the appropriate controller method:
     - `'list'` → `$controller->list()`
     - `'detail'` → `$controller->detail((int)$_GET['id'])`
   - If the action is unknown, show a 404 message.

##### Self-Check

- [ ] Files are organised into `controllers/`, `models/`, `views/` folders
- [ ] `index.php` reads `$_GET['action']` and routes to the correct controller method
- [ ] `ProductController::list()` includes the layout and list view
- [ ] `ProductController::detail(int $id)` includes the layout and detail view
- [ ] Clicking "View Details" navigates to `?action=detail&id=X` and shows one product
- [ ] Unknown actions display a "404 — Page not found" message
- [ ] No HTML is echoed directly from the controller or model (all HTML is in `views/`)

---

#### Exercise C: Interface & Abstract Class (Challenge/Bonus)

##### Task Description

Refine your MVC app from Exercise B by introducing an **interface** and an **abstract class** to enforce a contract that all views must follow.

##### Step-by-Step Instructions

1. Create an interface called `Renderable` in `interfaces/Renderable.php`:
   - Define one method: `public function render(array $data): string;`
   - This method must return the HTML content as a string (not echo it directly).

2. Create an **abstract class** `BaseView` in `views/BaseView.php` that implements `Renderable`:
   - Add a `protected` method `escape(string $value): string` that wraps `htmlspecialchars()` with `ENT_QUOTES` and `UTF-8`.
   - Add a `protected` method `renderLayout(string $title, string $content): string` that returns the full HTML page (header, nav, `$content`, footer).

3. Create `ProductListView extends BaseView` in `views/ProductListView.php`:
   - Implement `render(array $data): string` — receives `$data['products']` and returns an HTML string of product cards.
   - Use `$this->escape()` on all product data.

4. Create `ProductDetailView extends BaseView` in `views/ProductDetailView.php`:
   - Implement `render(array $data): string` — receives `$data['product']` and returns the detail HTML.
   - If the product is `null`, return a "not found" message.

5. Create `ErrorView extends BaseView` in `views/ErrorView.php`:
   - Implement `render(array $data): string` — receives `$data['message']` and `$data['code']` (HTTP status code).
   - Returns an error page displaying the code and message.

6. Update your `ProductController` to use the view classes instead of `include`:
   - `$view = new ProductListView();`
   - `echo $view->render(['products' => $products]);`

##### Self-Check

- [ ] `Renderable` interface defines `render(array $data): string`
- [ ] `BaseView` is abstract and implements `Renderable`
- [ ] `BaseView::escape()` correctly wraps `htmlspecialchars()`
- [ ] `ProductListView`, `ProductDetailView`, and `ErrorView` all extend `BaseView`
- [ ] All views return HTML strings (not echo directly)
- [ ] Controller uses view objects: `$view->render([...])` instead of `include`
- [ ] Visiting an invalid action displays the `ErrorView` 404 page

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and runs without errors | 4 | ☐ |
| **Exercise B** submitted and MVC works | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if OOP classes work, MVC structure is correct, CRUD methods function
- Deduct 2 pts if file does not run (syntax errors, class not found)
- Deduct 1 pt if MVC is incomplete or missing key methods

### 11.2 Homework 11 → `week-11/homework/`

#### Overview

Refactor your Contact Manager from Homework 10 to use **Object-Oriented Programming** and the **MVC (Model-View-Controller)** architectural pattern. This assignment reinforces OOP principles — classes, inheritance, encapsulation, and design patterns — applied to a real PHP web application. You will also implement a simple front-controller with a Router class and use `spl_autoload_register` for automatic class loading.

#### Requirements

##### Functional Requirements

- **All CRUD operations from Homework 10 must still work** (Create, Read, Update, Delete contacts).
- The application must be accessible through a single entry point (`index.php`) that dispatches requests via a Router.
- Views must render the same HTML output as Homework 10 (forms, tables, validation messages).

##### Technical Requirements

1. **Database Class (Singleton Pattern)**
   - Create a `Database` class in `app/core/Database.php`.
   - Implement the Singleton pattern so only one PDO connection exists per request.
   - Provide a static `getInstance()` method and a `getConnection()` method.

2. **Base Model Class**
   - Create an abstract `Model` class in `app/models/Model.php`.
   - It should receive the PDO connection from `Database::getInstance()` in its constructor.
   - Provide a protected `$db` property for child models.

3. **ContactModel**
   - Create `app/models/ContactModel.php` extending `Model`.
   - Move all database queries (INSERT, SELECT, UPDATE, DELETE) into this class as methods.
   - All queries must use **prepared statements**.

4. **ContactController**
   - Create `app/controllers/ContactController.php`.
   - Implement methods: `index()`, `create()`, `store()`, `edit()`, `update()`, `delete()`.
   - Each method handles request processing, calls the model, and loads the appropriate view.

5. **Views**
   - Organize view files under `app/views/contacts/`:
     - `index.php` — list all contacts
     - `create.php` — create form
     - `edit.php` — edit form
     - `layout.php` or `header.php` / `footer.php` — shared HTML structure
   - Use `include` or `require` to compose views.

6. **Router Class**
   - Create `app/core/Router.php`.
   - Parse the URL (using `$_GET['route']` or `$_SERVER['REQUEST_URI']`) and map it to the correct controller method.
   - Support at minimum: `/`, `/create`, `/store`, `/edit?id=`, `/update`, `/delete?id=`.

7. **Autoloading**
   - Use `spl_autoload_register()` in `public/index.php` (or a `bootstrap.php`) to automatically load classes based on namespace or directory convention.
   - Map namespaces to directories (e.g., `App\Controllers\*` → `app/controllers/`).

8. **Folder Structure**

   ```
   contact_manager/
   ├── public/
   │   ├── index.php          # Single entry point (front controller)
   │   └── css/
   │       └── style.css
   ├── app/
   │   ├── core/
   │   │   ├── Database.php
   │   │   └── Router.php
   │   ├── controllers/
   │   │   └── ContactController.php
   │   ├── models/
   │   │   ├── Model.php
   │   │   └── ContactModel.php
   │   └── views/
   │       ├── layout.php
   │       └── contacts/
   │           ├── index.php
   │           ├── create.php
   │           └── edit.php
   ├── config/
   │   └── database.php
   └── README.md
   ```

#### Deliverables

| File | Description |
|------|-------------|
| `public/index.php` | Front controller — entry point, autoloading, routing |
| `app/core/Database.php` | Singleton database connection class |
| `app/core/Router.php` | Simple URL-to-controller-method router |
| `app/models/Model.php` | Abstract base model with DB connection |
| `app/models/ContactModel.php` | Contact-specific database operations |
| `app/controllers/ContactController.php` | Controller handling all contact actions |
| `app/views/contacts/*.php` | View templates for each action |
| `app/views/layout.php` | Shared HTML layout (header/footer) |
| `config/database.php` | Database configuration (host, dbname, user, pass) |
| `README.md` | Setup instructions and brief architecture explanation |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| OOP Implementation | 30 | Correct use of classes, inheritance (Model hierarchy), Singleton pattern, encapsulation, visibility modifiers (public/protected/private) |
| MVC Structure | 25 | Clean separation: models handle data, controllers handle logic, views handle presentation; correct folder organization |
| Functionality Preserved | 20 | All CRUD operations work identically to Homework 10; no broken features |
| Autoloading | 15 | `spl_autoload_register()` correctly loads all classes without manual `require`/`include` for class files |
| Code Quality | 10 | Consistent naming conventions, meaningful method names, clean formatting, helpful comments, a clear README |

#### Tips

- **Start with the Database singleton** — everything else depends on the connection. Test it before moving on.
- **Refactor incrementally**: first get the Model and ContactModel working with the old procedural code, then add the Controller and Router.
- **Use namespaces** (e.g., `namespace App\Core;`, `namespace App\Models;`) to make autoloading clean and avoid class name conflicts.
- **Pass data to views** by setting properties on the controller or by passing an associative array: `$this->view('contacts/index', ['contacts' => $contacts])`.
- **The Router does not need to be complex** — a simple `switch` or `match` on the route parameter is sufficient for this assignment.
- **Test each piece in isolation** before wiring everything together through the front controller.
- Refer to the session 11 lecture slides for examples of the Singleton pattern and MVC structure in PHP.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- The MVC folder structure of your refactored Contact Manager in VS Code (models, views, controllers, router).
- One Model and one Controller open, with you naming each one's responsibility.
- How the Router dispatches a request like `/contacts/edit` to the right controller action.
- The refactored app still running in the browser — do one action (e.g., open the contact list) live.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 12 — Web Application Development

➡️ After the midterm — same repo, folder and video rules; graded under the end-of-course components.

| Item | Details |
|---|---|
| Read before class | `ebook/12-web-application-development.md` |
| In-class exercise | Save to `week-12/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session12_exercise.php` (and related files)) |
| Homework | Save to `week-12/homework/` — `product_app/` |
| Deadline | Exercise 12 and Homework 12: **Sunday 23:59 of Week 13** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W12 \| Exercise \| ...` and `INS3064 \| W12 \| Homework 12 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-12/exercise.md` · `homework/session-12/homework.md` |

### 12.1 In-class exercise → `week-12/exercise/`

#### Learning Objectives

- Build a complete CRUD (Create, Read, Update, Delete) web application with PHP and MySQL
- Implement form handling with server-side validation and sticky forms
- Use the POST-redirect-GET pattern to prevent duplicate submissions
- Handle file uploads with MIME type validation and safe filename generation
- Create a data-driven dashboard with aggregate SQL queries

---

#### Exercise A: Complete CRUD — Product Manager (Required)

##### Task Description

Build a **product management application** with full CRUD functionality. Users can list products, add new products, edit existing products, and delete products. The app uses a category dropdown populated from a separate table and displays success/error flash messages.

Create the following files:

```
product_manager/
├── index.php        ← Product list (Read)
├── create.php       ← Add product form (Create)
├── edit.php         ← Edit product form (Update)
├── delete.php       ← Delete handler (Delete)
├── config.php       ← DB connection + table setup
└── style.css        ← Basic styling
```

##### Step-by-Step Instructions

1. Create `config.php`:
   - Connect to MySQL with PDO (error mode: exception, fetch mode: assoc).
   - Create `categories` and `products` tables if they don't exist.
   - Seed 4 categories and 5 sample products.

2. Create `index.php`:
   - Query all products with their category name using a `JOIN`.
   - Display products in an HTML table with columns: ID, Name, Category, Price, Stock, Actions (Edit | Delete).
   - Show a total product count at the top.
   - Show a flash message if one exists in the session.
   - Include an "Add New Product" button linking to `create.php`.

3. Create `create.php`:
   - Display a form with fields: Name, Category (dropdown from DB), Price, Stock, Description (textarea).
   - On GET: show the empty form.
   - On POST: validate inputs — Name not empty, Price > 0, Stock >= 0, Category must exist.
   - On success: insert into DB, set a session flash message, redirect to `index.php` (POST-redirect-GET).
   - On failure: redisplay the form with errors and sticky values.

4. Create `edit.php`:
   - Accept `id` from `$_GET`. If missing or invalid, redirect to `index.php`.
   - Load the product from the DB. If not found, show an error and a link back.
   - On GET: pre-fill the form with current values.
   - On POST: validate and update. Redirect to `index.php` on success.

5. Create `delete.php`:
   - Accept `id` from `$_GET`.
   - On GET: show a confirmation page with the product name and a "Confirm Delete" button inside a form.
   - On POST: delete the product, set a flash message, redirect to `index.php`.

6. Create `style.css`: style the table, forms, buttons, and flash messages (green for success, red for error).

##### Self-Check

- [ ] `index.php` displays all products with their category name (JOIN query)
- [ ] `create.php` validates all fields and shows errors on failure (sticky form)
- [ ] Successful create redirects to `index.php` with a flash message (POST-redirect-GET)
- [ ] `edit.php` pre-fills the form with current product data
- [ ] `delete.php` shows a confirmation page on GET and deletes on POST
- [ ] Category dropdown in the form is populated from the `categories` table
- [ ] All queries use prepared statements (no raw user input in SQL)

---

#### Exercise B: Image Upload (Required)

##### Task Description

Extend the Product Manager from Exercise A by adding **image upload** functionality. Each product can have an image that is validated for MIME type, limited in file size, and stored with a safe filename.

##### Step-by-Step Instructions

1. Alter the `products` table to add an `image` column:
   ```sql
   ALTER TABLE products ADD COLUMN image VARCHAR(255) DEFAULT NULL;
   ```

2. Create an `uploads/` directory in the `product_manager/` folder. Make sure it is writable.

3. Modify `create.php`:
   - Add `enctype="multipart/form-data"` to the `<form>` tag.
   - Add a file input: `<input type="file" name="image" accept="image/*">`.
   - On form submission, validate the uploaded file:
     - Check that the file was actually uploaded (`UPLOAD_ERR_OK`).
     - Limit file size to **2 MB** (`2 * 1024 * 1024` bytes).
     - Validate MIME type using `finfo_file()` — allow only `image/jpeg`, `image/png`, `image/gif`, `image/webp`.
     - Generate a **safe filename** using `bin2hex(random_bytes(16))` plus the correct extension.
   - Move the file to `uploads/` using `move_uploaded_file()`.
   - Store the filename in the `products.image` column.

4. Modify `edit.php`:
   - Show the current image (if any) with a small preview.
   - Allow the user to upload a new image (replace the old one).
   - If no new file is uploaded, keep the existing image.

5. Modify `index.php`:
   - Show a small thumbnail next to each product name (or a placeholder if no image).

##### Self-Check

- [ ] Form has `enctype="multipart/form-data"`
- [ ] `finfo_file()` is used to check the real MIME type (not `$_FILES['type']`)
- [ ] File size is limited to 2 MB
- [ ] Filenames are random hex strings (not the original user filename)
- [ ] `move_uploaded_file()` is used (not `copy()`)
- [ ] Old images are deleted from `uploads/` when replaced (edit.php)
- [ ] Product list shows thumbnails for products that have images

---

#### Exercise C: Dashboard Stats (Challenge/Bonus)

##### Task Description

Create a **dashboard page** that displays aggregate statistics about the product inventory using SQL aggregate functions.

##### Step-by-Step Instructions

1. Create `dashboard.php` in the `product_manager/` folder.

2. Write SQL queries to calculate:
   - **Total products**: `COUNT(*)` from products.
   - **Total inventory value**: `SUM(price * stock)` from products.
   - **Average product price**: `AVG(price)` from products.
   - **Products per category**: `GROUP BY category` with counts.
   - **Low stock items**: Products where `stock < 10`.
   - **Most expensive product**: `MAX(price)` with the product name.

3. Display the stats on the dashboard page:
   - A summary row at the top with 4 stat cards (total products, total value, avg price, low stock count).
   - A "Products per Category" table or bar.
   - A "Low Stock Alert" table listing products with stock < 10.
   - A "Most Expensive Product" highlight card.

4. Add a link to the dashboard from the `index.php` navigation.

##### Self-Check

- [ ] Dashboard displays total product count using `COUNT(*)`
- [ ] Total inventory value uses `SUM(price * stock)`
- [ ] Average price uses `AVG(price)` formatted to 2 decimal places
- [ ] Products per category uses `GROUP BY` with `LEFT JOIN`
- [ ] Low stock query filters with `WHERE stock < 10`
- [ ] Most expensive product query uses `ORDER BY price DESC LIMIT 1` or `MAX()`
- [ ] All values are formatted with `number_format()` for display

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and CRUD works | 4 | ☐ |
| **Exercise B** submitted and file upload works | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if CRUD operations work, file upload validates correctly, PRG pattern used
- Deduct 2 pts if file does not run or CRUD is broken
- Deduct 1 pt if upload validation is missing or flash messages don't work

### 12.2 Homework 12 → `week-12/homework/`

#### Overview

Build a complete **Product Management System** — a full-featured mini web application with categories and products. This assignment brings together everything learned so far: database design with foreign keys, full CRUD operations, file uploads, pagination, search/filter, form validation, and responsive styling. You will build a real application from scratch (or on top of your Homework 11 MVC structure).

#### Requirements

##### Functional Requirements

1. **Categories Management**
   - Full CRUD: list all categories, add new category, edit category, delete category.
   - Each category has: `id`, `name`, `description`, `created_at`.

2. **Products Management**
   - Full CRUD: list all products, add new product, edit product, delete product.
   - Each product has: `id`, `name`, `description`, `price`, `category_id` (foreign key), `image`, `created_at`, `updated_at`.
   - **Category dropdown** on the product form — select from existing categories.
   - When a category is deleted, handle the foreign key constraint (either prevent deletion if products exist, or set `category_id` to NULL).

3. **Image Upload**
   - Allow uploading a product image (JPEG, PNG, GIF, max 2 MB).
   - Validate file type using both MIME type and file extension.
   - Store uploaded images in a dedicated `uploads/` directory.
   - Display product images in the product list and detail views.
   - When editing a product, optionally replace the existing image.

4. **Pagination**
   - Product list must be paginated (10 products per page).
   - Display page navigation (Previous / page numbers / Next).

5. **Search and Filters**
   - Search products by name (partial match with `LIKE`).
   - Filter products by category (dropdown).
   - Combine search and filter together.
   - Preserve search/filter values in the form after submission.

6. **User Feedback**
   - Display success messages after create/update/delete operations (e.g., "Product created successfully").
   - Display validation error messages when form input is invalid.
   - Use the **POST-Redirect-GET** pattern to prevent form resubmission on refresh.

7. **Responsive Design**
   - Use CSS (or Bootstrap) to make the application look reasonable on both desktop and mobile screens.
   - Product list should adapt layout for smaller viewports.

##### Technical Requirements

- Use the **MVC structure** from Homework 11 (or build one if you didn't complete it).
- All database queries must use **prepared statements**.
- All user output must be escaped with `htmlspecialchars()`.
- Use `password_hash` / `password_verify` if you include any user feature (optional for this homework; required in Homework 13).
- Store database configuration in a separate `config/` file.

##### Database Schema

```sql
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category_id INT,
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);
```

##### Folder Structure

```
product_app/
├── public/
│   ├── index.php
│   ├── css/
│   │   └── style.css
│   └── uploads/
│       └── .gitkeep
├── app/
│   ├── core/
│   ├── controllers/
│   │   ├── CategoryController.php
│   │   └── ProductController.php
│   ├── models/
│   │   ├── CategoryModel.php
│   │   └── ProductModel.php
│   └── views/
│       ├── layout.php
│       ├── categories/
│       │   ├── index.php
│       │   ├── create.php
│       │   └── edit.php
│       └── products/
│           ├── index.php
│           ├── create.php
│           └── edit.php
├── config/
│   └── database.php
├── sql/
│   └── schema.sql
└── README.md
```

#### Deliverables

| File | Description |
|------|-------------|
| `public/index.php` | Front controller with routing for categories and products |
| `app/controllers/CategoryController.php` | CRUD controller for categories |
| `app/controllers/ProductController.php` | CRUD controller for products (including image upload) |
| `app/models/CategoryModel.php` | Database operations for categories |
| `app/models/ProductModel.php` | Database operations for products (with pagination, search, filter) |
| `app/views/categories/*.php` | Category view templates |
| `app/views/products/*.php` | Product view templates (with category dropdown, image display, pagination) |
| `app/views/layout.php` | Shared responsive layout |
| `public/css/style.css` | Application styles (responsive) |
| `config/database.php` | Database configuration |
| `sql/schema.sql` | SQL file to create the database tables (with sample data) |
| `README.md` | Setup instructions |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| CRUD Completeness | 30 | Full Create, Read, Update, Delete for both categories and products; foreign key relationship works; category dropdown populated correctly |
| File Upload | 20 | Image upload with proper validation (type, size); images stored and displayed; edit allows image replacement |
| Search & Filter | 15 | Search by name works; filter by category works; combined search + filter; form values preserved after search |
| Security | 15 | Prepared statements on all queries; `htmlspecialchars()` on all output; file upload validation prevents malicious files |
| Pagination | 10 | Products paginated with correct page count; navigation works; current page highlighted; search/filter preserved across pages |
| UI/UX | 10 | Responsive layout; clear success/error messages; POST-Redirect-GET pattern; clean and usable interface |

#### Tips

- **Start with the database schema** — run `schema.sql` and insert a few sample categories before building the application.
- **Build categories first** since they are simpler and products depend on them.
- **Image upload is the trickiest part** — test it independently before integrating it into the product form. Use `$_FILES`, `move_uploaded_file()`, and validate carefully.
- **For pagination**, use `SELECT COUNT(*)` to get total records, then calculate total pages: `ceil($total / $perPage)`. Use `LIMIT` and `OFFSET` in your query.
- **POST-Redirect-GET**: after a successful POST (create/update/delete), use `header('Location: ...')` and `exit()` to redirect. Store the success message in `$_SESSION` and display it on the redirected page.
- **Bootstrap** can save significant time on responsive design — use the CDN version (`<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">`).
- **Test edge cases**: delete a category that has products, search with no results, upload a file that is too large, submit a form with missing required fields.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your Product Management System open in the browser.
- Adding one product with an image upload live, then seeing it (with the image) in the list.
- Pagination working — move to another page of the product list.
- One filter or search applied live, with the list updating.
- Deleting that product and explaining how the foreign key handling keeps the data consistent.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 13 — Cookies and Sessions

➡️ After the midterm — same repo, folder and video rules; graded under the end-of-course components.

| Item | Details |
|---|---|
| Read before class | `ebook/13-cookies-and-sessions.md` |
| In-class exercise | Save to `week-13/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session13_exercise.php` (and related files)) |
| Homework | Save to `week-13/homework/` — `product_app/` |
| Deadline | Exercise 13 and Homework 13: **Sunday 23:59 of Week 14** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W13 \| Exercise \| ...` and `INS3064 \| W13 \| Homework 13 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-13/exercise.md` · `homework/session-13/homework.md` |

### 13.1 In-class exercise → `week-13/exercise/`

#### Learning Objectives

- Use `session_start()` and `$_SESSION` to manage user state across pages
- Implement user registration with `password_hash()` and login with `password_verify()`
- Set and read cookies with `setcookie()` including security attributes
- Build a "Remember Me" feature that persists login across browser restarts
- Implement role-based access control (admin vs. regular user)

---

#### Exercise A: Login System (Required)

##### Task Description

Build a **registration and login system** using PHP sessions. New users register with a username, email, and password (hashed with `password_hash`). Returning users log in with their credentials (verified with `password_verify`). Once logged in, their username is stored in `$_SESSION` and displayed on every page.

Create the following files:

```
auth_app/
├── config.php       ← DB connection + table setup
├── register.php     ← Registration form and handler
├── login.php        ← Login form and handler
├── logout.php       ← Destroy session, redirect to login
├── dashboard.php    ← Protected page (only for logged-in users)
├── includes/
│   ├── header.php   ← Shared HTML header (shows username if logged in)
│   └── footer.php   ← Shared HTML footer
└── style.css        ← Basic styling
```

##### Step-by-Step Instructions

1. Create `config.php`:
   - Start the session (`session_start()`).
   - Connect to MySQL with PDO.
   - Create a `users` table with columns: `id`, `username` (UNIQUE), `email` (UNIQUE), `password_hash`, `role` (ENUM: 'user', 'admin', DEFAULT 'user'), `created_at`.
   - Insert a default admin user: username `admin`, password `admin123` (hashed with `password_hash()`).

2. Create `register.php`:
   - On GET: display a registration form with Username, Email, Password, and Confirm Password fields.
   - On POST: validate:
     - Username: not empty, 3–30 characters, alphanumeric + underscore only.
     - Email: valid format (`filter_var` with `FILTER_VALIDATE_EMAIL`).
     - Password: at least 6 characters.
     - Confirm password: must match password.
   - Check that username and email are not already taken (query the database).
   - If valid: hash the password with `password_hash($password, PASSWORD_DEFAULT)`, insert into DB, redirect to `login.php` with a success message.
   - If invalid: redisplay form with errors and sticky values.

3. Create `login.php`:
   - On GET: display a login form with Username and Password fields.
   - On POST: look up the user by username. If found, verify with `password_verify($password, $user['password_hash'])`.
   - On success: store `user_id`, `username`, and `role` in `$_SESSION`, redirect to `dashboard.php`.
   - On failure: show "Invalid username or password" (do not reveal which one was wrong).

4. Create `dashboard.php`:
   - Check if the user is logged in: if `$_SESSION['user_id']` is not set, redirect to `login.php`.
   - Display a welcome message with the username.
   - Include a "Logout" link.

5. Create `logout.php`:
   - Destroy the session (`session_destroy()`).
   - Redirect to `login.php`.

6. Create `includes/header.php` and `includes/footer.php`:
   - `header.php`: HTML boilerplate, nav bar that shows the username and "Logout" link if logged in, or "Login | Register" links if not.
   - `footer.php`: closing HTML tags and copyright.

##### Self-Check

- [ ] `password_hash()` is used when storing passwords (registration)
- [ ] `password_verify()` is used when checking passwords (login)
- [ ] `$_SESSION` stores `user_id`, `username`, and `role` on login
- [ ] `dashboard.php` redirects to `login.php` if user is not logged in
- [ ] `logout.php` calls `session_destroy()` and redirects to `login.php`
- [ ] Login error message is generic ("Invalid username or password")
- [ ] Username and email uniqueness is checked before registration
- [ ] All output is escaped with `htmlspecialchars()`

---

#### Exercise B: Remember Me (Required)

##### Task Description

Add a **"Remember Me"** checkbox to the login form. When checked, a secure cookie is set that automatically logs the user back in when they return — even after closing the browser.

##### Step-by-Step Instructions

1. Generate a **remember token** when a user logs in with "Remember Me" checked:
   - Create a random token: `bin2hex(random_bytes(32))`.
   - Store the token hash in a new `remember_tokens` table (columns: `id`, `user_id` FK, `token_hash` VARCHAR(64), `expires_at` DATETIME).
   - Set a cookie named `remember_me` with the raw token value.

2. Add auto-login logic to `config.php` (at the top, after `session_start`):
   - If the user is NOT logged in (no `$_SESSION['user_id']`) but the `remember_me` cookie exists:
     - Hash the cookie value and look it up in `remember_tokens`.
     - If found and not expired, log the user in by setting `$_SESSION` values.
     - Delete the used token and issue a new one (token rotation).

3. Update `login.php`:
   - Add a "Remember Me" checkbox to the form.
   - On successful login, if checked, generate and store the token.

4. Update `logout.php`:
   - Delete the remember token from the database.
   - Delete the `remember_me` cookie.

5. Set proper cookie security attributes:
   - `httponly` → true (JavaScript cannot read the cookie)
   - `secure` → true if on HTTPS, false for localhost development
   - `samesite` → `'Lax'`
   - `expires` → time() + 30 days
   - `path` → `'/'`

##### Self-Check

- [ ] Login form has a "Remember Me" checkbox
- [ ] A random token is generated with `bin2random_bytes(32)` (not `rand()`)
- [ ] The token HASH (SHA-256) is stored in the database (not the raw token)
- [ ] The RAW token is set in the cookie (not the hash)
- [ ] Cookie has `httponly => true` attribute
- [ ] Cookie has `samesite => 'Lax'` attribute
- [ ] Auto-login checks the token hash in the DB and verifies expiry
- [ ] Logout deletes the token from the DB and clears the cookie
- [ ] Token rotation: old token is deleted and a new one is issued on auto-login

---

#### Exercise C: Role-Based Access Control (Challenge/Bonus)

##### Task Description

Extend the login system with **role-based access control**. There are two roles: `admin` and `user`. Admins can access an admin dashboard with user management; regular users can only access the standard dashboard. Attempting to access a restricted page shows an "Unauthorized" error.

##### Step-by-Step Instructions

1. Update `config.php` — add a helper function:
   ```php
   function requireRole(string $role): void
   {
       requireLogin();
       if ($_SESSION['role'] !== $role) {
           header('Location: unauthorized.php');
           exit;
       }
   }
   ```

2. Create `admin_dashboard.php`:
   - Call `requireRole('admin')` at the top.
   - Display a list of all users (username, email, role, created_at) from the `users` table.
   - Show a count of total users and total admins.
   - Include a form to change any user's role (dropdown: user ↔ admin). On POST, update the role.

3. Create `unauthorized.php`:
   - Display a "403 Forbidden" message explaining the user doesn't have permission.
   - Include a link back to `dashboard.php`.

4. Update `dashboard.php`:
   - If the user is an admin, show a link to `admin_dashboard.php`.
   - If the user is a regular user, show only their own account info.

5. Add a second seed user in `config.php`:
   - Username: `student`, password: `student123`, role: `user`.

##### Self-Check

- [ ] `requireRole('admin')` redirects non-admin users to `unauthorized.php`
- [ ] Admin dashboard displays all users in a table
- [ ] Admin can change a user's role via a dropdown and form submit
- [ ] Regular users see `unauthorized.php` when accessing `admin_dashboard.php`
- [ ] `dashboard.php` shows an "Admin Panel" link only for admin users
- [ ] `unauthorized.php` displays a clear 403 message with navigation links
- [ ] Role changes are persisted in the database and reflected on next page load

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and login/logout works | 4 | ☐ |
| **Exercise B** submitted and Remember Me works | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if session management works, login/logout functions, password hashing used
- Deduct 2 pts if file does not run or sessions don't work
- Deduct 1 pt if Remember Me cookie is missing or password not hashed

### 13.2 Homework 13 → `week-13/homework/`

#### Overview

Extend your Product Management System (Homework 12) with a complete **authentication system** using cookies and sessions. Users must register and log in before accessing the application. You will implement secure password hashing, session-based authentication, a "remember me" cookie, protected routes, and user account management features.

#### Requirements

##### Functional Requirements

1. **User Registration**
   - Registration form with fields: username, email, password, confirm password.
   - Validate: unique username/email, password minimum 8 characters, passwords must match.
   - Hash passwords with `password_hash()` before storing in the database.
   - After successful registration, redirect to the login page with a success message.

2. **User Login**
   - Login form with username/email and password.
   - Verify credentials using `password_verify()`.
   - On success, create a session and redirect to the product dashboard.
   - On failure, display an error message and stay on the login page.

3. **Session-Based Authentication**
   - Start sessions on every page.
   - Store `user_id` and `username` in `$_SESSION` upon login.
   - Regenerate session ID on login (`session_regenerate_id(true)`) to prevent session fixation.

4. **"Remember Me" Cookie**
   - Checkbox on the login form: "Remember me".
   - When checked, set a long-lived cookie (e.g., 30 days) with a secure random token.
   - Store the token (hashed) in the `users` table alongside the user ID.
   - On subsequent visits, if no active session exists but a valid remember-me cookie is found, automatically log the user in.
   - Cookie must be set with `httponly`, `secure` (in production), and `samesite=Lax` (or `Strict`).

5. **Logout**
   - Destroy the session (`session_destroy()`).
   - Delete the remember-me cookie (and clear the token from the database).
   - Redirect to the login page.

6. **Protected Routes**
   - All product and category routes must be **protected** — if the user is not logged in (no session and no valid remember-me cookie), redirect to `/login`.
   - Login and registration pages should be accessible without authentication.

7. **User Profile Page**
   - Display current user's information (username, email, registration date).
   - Allow the user to update their email.

8. **Change Password**
   - Form with current password, new password, and confirm new password.
   - Verify the current password with `password_verify()` before updating.
   - Hash the new password with `password_hash()`.

9. **Flash Messages**
   - Display success/error messages that persist across a redirect (store in `$_SESSION`, display once, then unset).

##### Technical Requirements

- Add a `users` table to the database:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    remember_token VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

- Use `password_hash($password, PASSWORD_DEFAULT)` — do **not** use MD5, SHA1, or custom hashing.
- Use `password_verify($password, $hash)` to check passwords.
- Use `session_regenerate_id(true)` on login to prevent session fixation.
- Set cookies with appropriate security flags:

```php
setcookie('remember_me', $token, [
    'expires'  => time() + 86400 * 30,
    'path'     => '/',
    'domain'   => '',
    'secure'   => true,      // set to false for local HTTP testing
    'httponly'  => true,
    'samesite' => 'Lax'
]);
```

##### New/Updated Folder Structure

```
product_app/
├── public/
│   ├── index.php
│   ├── css/
│   │   └── style.css
│   └── uploads/
├── app/
│   ├── core/
│   │   ├── Database.php
│   │   ├── Router.php
│   │   └── Auth.php          # NEW — authentication helper
│   ├── controllers/
│   │   ├── AuthController.php # NEW — login, register, logout
│   │   ├── UserController.php # NEW — profile, change password
│   │   ├── CategoryController.php
│   │   └── ProductController.php
│   ├── models/
│   │   ├── UserModel.php      # NEW
│   │   ├── CategoryModel.php
│   │   └── ProductModel.php
│   └── views/
│       ├── layout.php
│       ├── auth/              # NEW
│       │   ├── login.php
│       │   └── register.php
│       ├── user/              # NEW
│       │   ├── profile.php
│       │   └── change-password.php
│       ├── categories/
│       └── products/
├── config/
│   └── database.php
├── sql/
│   └── schema.sql            # Updated with users table
└── README.md
```

#### Deliverables

| File | Description |
|------|-------------|
| `app/core/Auth.php` | Helper class: `login()`, `logout()`, `check()`, `user()`, `rememberMe()`, `validateRememberMe()` |
| `app/controllers/AuthController.php` | Login, register, logout actions |
| `app/controllers/UserController.php` | Profile display, email update, change password |
| `app/models/UserModel.php` | User CRUD: create, findByUsername/Email, updatePassword, updateEmail, remember token operations |
| `app/views/auth/login.php` | Login form with remember-me checkbox |
| `app/views/auth/register.php` | Registration form |
| `app/views/user/profile.php` | User profile page |
| `app/views/user/change-password.php` | Change password form |
| `sql/schema.sql` | Updated schema including `users` table |
| All Homework 12 files | Existing product/category functionality, now protected |
| `README.md` | Updated setup instructions |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| Auth Functionality | 30 | Registration works (hashed passwords stored); login verifies credentials; logout destroys session; profile and change-password work correctly |
| Security | 25 | `password_hash()`/`password_verify()` used (not MD5/SHA1); `session_regenerate_id()` on login; session hijacking prevention; prepared statements on all queries |
| Remember Me | 20 | Cookie set with `httponly`, `secure`, `samesite` flags; token stored hashed in DB; auto-login on return; token cleared on logout |
| Protected Routes | 15 | Unauthenticated users redirected to `/login`; authenticated users cannot access login/register pages; all product/category routes require login |
| User Experience | 10 | Flash messages display correctly; form validation errors shown clearly; smooth registration → login → dashboard flow |

#### Tips

- **Create an `Auth` helper class** with static methods like `Auth::check()`, `Auth::user()`, `Auth::login($user)`, `Auth::logout()`. Call it from your Router or controller to protect routes.
- **Call `session_start()` early** — in your bootstrap file or at the top of `index.php`, before any output.
- **Remember-me token security**: generate a token with `bin_random(32)`, store its **hash** (`hash('sha256', $token)`) in the database, and send the raw token in the cookie. On validation, hash the cookie value and compare with the stored hash.
- **For the Router**, add a middleware concept or a simple check at the top of each protected controller:

  ```php
  if (!Auth::check()) {
      header('Location: /login');
      exit();
  }
  ```

- **Flash messages pattern**: set `$_SESSION['flash'] = ['type' => 'success', 'message' => '...']` before redirecting, then in the layout, display it and `unset($_SESSION['flash'])`.
- **Test the full flow**: register → login → use app → logout → try accessing a protected page (should redirect) → login with remember me → close browser → reopen (should stay logged in).
- **Cookie `secure` flag**: set to `false` when testing on `http://localhost`; set to `true` in production over HTTPS.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Registering a new account live, with the success feedback on screen.
- Logging out, then logging back in with the new account.
- While logged out, opening a protected URL directly and showing the redirect to the login page.
- Where `session_regenerate_id()` runs in your code and how the remember-me cookie is set and checked.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 14 — Security Methods

➡️ After the midterm — same repo, folder and video rules; graded under the end-of-course components.

| Item | Details |
|---|---|
| Read before class | `ebook/14-security-methods.md` |
| In-class exercise | Save to `week-14/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session14_exercise.php` (and related files)) |
| Homework | Save to `week-14/homework/` — `product_app/`, `SECURITY_CHECKLIST.md` |
| Deadline | Exercise 14 and Homework 14: **Sunday 23:59 of Week 15** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W14 \| Exercise \| ...` and `INS3064 \| W14 \| Homework 14 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-14/exercise.md` · `homework/session-14/homework.md` |

### 14.1 In-class exercise → `week-14/exercise/`

#### Learning Objectives

- Prevent SQL injection by using prepared statements for all database queries
- Prevent Cross-Site Scripting (XSS) by escaping all user-supplied output
- Prevent Cross-Site Request Forgery (CSRF) by adding tokens to forms
- Secure file uploads by validating MIME types, limiting sizes, and storing files safely
- Audit existing code for security vulnerabilities and apply fixes

---

#### Exercise A: Secure Login (Required)

##### Task Description

Build a **secure login form** that defends against the three most common web attacks: SQL injection, XSS, and CSRF. Every form includes a CSRF token, every database query uses a prepared statement, and every piece of output is escaped with `htmlspecialchars()`.

Create the following files:

```
secure_app/
├── config.php       ← DB connection, session setup, security helpers
├── login.php        ← Secure login form with CSRF token
├── register.php     ← Secure registration with CSRF token
├── dashboard.php    ← Protected page displaying user data
├── logout.php       ← Session destroy + redirect
└── style.css        ← Basic styling
```

##### Step-by-Step Instructions

1. Create `config.php`:
   - Start session with secure settings (see Starter Code).
   - Connect to MySQL with PDO (exception mode, assoc fetch).
   - Create a `users` table with `id`, `username`, `email`, `password_hash`, `created_at`.
   - Add helper functions:
     - `generateCSRFToken()` — generates a random token, stores it in `$_SESSION['csrf_token']`, and returns it.
     - `getCSRFToken()` — returns the existing token or generates a new one.
     - `validateCSRFToken(string $token)` — compares the submitted token with the session token using `hash_equals()`. Returns `true`/`false`.
     - `e(string $value)` — shortcut for `htmlspecialchars($value, ENT_QUOTES, 'UTF-8')`.

2. Create `login.php`:
   - On GET: display the login form with a hidden CSRF token field.
   - On POST:
     - Validate the CSRF token FIRST. If invalid, reject the request.
     - Look up the user by username using a **prepared statement**.
     - Verify the password with `password_verify()`.
     - On success: regenerate the session ID (`session_regenerate_id(true)`), set session variables, redirect.
     - On failure: show an error message.
   - All output is escaped with the `e()` function.

3. Create `register.php`:
   - Same CSRF token pattern.
   - Validate inputs (username, email, password, confirm password).
   - Check uniqueness with a prepared statement.
   - Hash password with `password_hash(PASSWORD_DEFAULT)`.
   - Insert with a prepared statement.

4. Create `dashboard.php`:
   - Check authentication (redirect to login if not logged in).
   - Display user information escaped with `e()`.
   - Include a logout link.

5. Create `logout.php`:
   - Destroy session, redirect to `login.php`.

##### Self-Check

- [ ] Every `<form>` includes a CSRF token field via `csrfField()`
- [ ] `verifyCSRF()` is called at the START of every POST handler, before any other logic
- [ ] `hash_equals()` is used for CSRF token comparison (not `===`)
- [ ] `session_regenerate_id(true)` is called after successful login
- [ ] All SQL queries use prepared statements (no string concatenation of user input)
- [ ] All HTML output is escaped with `e()` / `htmlspecialchars()`
- [ ] `PDO::ATTR_EMULATE_PREPARES` is set to `false` for real prepared statements
- [ ] Login error is generic (does not reveal whether username exists)

---

#### Exercise B: Secure File Upload (Required)

##### Task Description

Build a **secure file upload** system for product images. The upload must validate the real MIME type (not just the file extension), limit the file size to 2 MB, generate a random filename, and store uploaded files **outside the web root** so they cannot be accessed directly via URL.

##### Step-by-Step Instructions

1. Create the directory structure:
   ```
   secure_app/
   ├── uploads_form.php    ← Upload form with CSRF token
   ├── uploads_handler.php ← Processes the upload
   ├── view_file.php       ← Serves uploaded files (authenticated)
   └── secure_uploads/     ← Outside web root (or protected with .htaccess)
   ```

2. Create `uploads_form.php`:
   - A form with `enctype="multipart/form-data"`.
   - A file input accepting images only: `<input type="file" name="product_image" accept="image/jpeg,image/png,image/gif,image/webp">`.
   - A hidden CSRF token field.
   - Display any upload errors.

3. Create `uploads_handler.php`:
   - Verify the CSRF token.
   - Validate the uploaded file:
     - Check `$_FILES['product_image']['error'] === UPLOAD_ERR_OK`.
     - Check file size ≤ 2 MB (`2 * 1024 * 1024`).
     - Validate MIME type using `finfo_file()` (NOT `$_FILES['type']`). Allow only: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.
     - Validate file extension matches the MIME type.
   - Generate a safe filename: `bin2hex(random_bytes(16))` + correct extension.
   - Move the file to the `secure_uploads/` directory using `move_uploaded_file()`.
   - Store the file metadata in a `uploaded_files` table: `id`, `original_name`, `stored_name`, `mime_type`, `file_size`, `uploaded_at`.
   - Redirect to the form with a success message.

4. Create `view_file.php`:
   - Accept an `id` parameter from `$_GET`.
   - Look up the file metadata in the database.
   - If found, set the `Content-Type` header to the stored MIME type, and read the file with `readfile()`.
   - If not found, return a 404.
   - This page requires authentication (check session).

5. Protect the `secure_uploads/` directory:
   - Add a `.htaccess` file that denies all direct access:
     ```apache
     Deny from all
     ```

##### Self-Check

- [ ] Form has `enctype="multipart/form-data"`
- [ ] CSRF token is verified before processing the upload
- [ ] `finfo_file()` is used to detect MIME type (not `$_FILES['type']`)
- [ ] File size is checked against 2 MB limit
- [ ] Filename is random hex (`bin2hex(random_bytes(16))`), not user-supplied
- [ ] Files are stored in `secure_uploads/` with `.htaccess` denying direct access
- [ ] `view_file.php` checks authentication before serving files
- [ ] File metadata (original name, stored name, MIME, size) is saved to the database
- [ ] `move_uploaded_file()` is used (not `copy()`)

---

#### Exercise C: Security Audit (Challenge/Bonus)

##### Task Description

You are given a **vulnerable PHP file** (`vulnerable.php`) containing multiple security issues. Your task is to **find all the vulnerabilities**, document them, and **rewrite the file** with all fixes applied.

##### Step-by-Step Instructions

1. Read the `vulnerable.php` code below carefully.
2. Identify every security vulnerability.
3. Create a file called `security_audit.md` listing each vulnerability with:
   - The line number(s) affected.
   - The type of vulnerability (SQL injection, XSS, CSRF, etc.).
   - A brief explanation of how an attacker could exploit it.
   - How you fixed it.
4. Create `secure_version.php` — the same functionality, but with all vulnerabilities fixed.

##### Starter Code — The Vulnerable File

```php
<?php
// vulnerable.php — FIND AND FIX ALL SECURITY ISSUES

// ISSUE 1: No session_start(), no CSRF protection

$db = new mysqli('localhost', 'root', '', 'secure_app');

// ISSUE 2: Error messages expose sensitive information
if ($db->connect_error) {
    die('Connection failed: ' . $db->connect_error);
}

// ===== SEARCH FEATURE =====
if (isset($_GET['q'])) {
    $query = $_GET['q'];

    // ISSUE 3: SQL Injection
    $result = $db->query("SELECT * FROM users WHERE username LIKE '%" . $query . "%'");

    echo '<h2>Search Results for: ' . $query . '</h2>';

    while ($row = $result->fetch_assoc()) {
        // ISSUE 4: XSS — output not escaped
        echo '<div class="user">';
        echo '  <strong>' . $row['username'] . '</strong>';
        echo '  <p>' . $row['email'] . '</p>';
        echo '</div>';
    }
}

// ===== LOGIN FEATURE =====
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login'])) {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // ISSUE 5: SQL Injection in login
    $result = $db->query("SELECT * FROM users WHERE username = '" . $username . "' AND password = '" . $password . "'");

    // ISSUE 6: Passwords stored/compared in plaintext
    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        $_SESSION['user_id'] = $user['id'];
        // ISSUE 7: Session fixation — no session_regenerate_id()
        echo 'Welcome, ' . $user['username'] . '!';
    } else {
        // ISSUE 8: Reveals that the username exists (information disclosure)
        echo 'Wrong password for user: ' . $username;
    }
}

// ===== PROFILE UPDATE =====
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_bio'])) {
    $bio = $_POST['bio'];
    $userId = $_SESSION['user_id'];

    // ISSUE 9: SQL Injection in UPDATE
    $db->query("UPDATE users SET bio = '" . $bio . "' WHERE id = " . $userId);

    // ISSUE 10: No CSRF protection on the update form
    echo 'Bio updated! You wrote: ' . $bio;
    // ISSUE 11: XSS in confirmation message
}

// ===== FILE UPLOAD =====
if (isset($_FILES['avatar'])) {
    $filename = $_FILES['avatar']['name'];

    // ISSUE 12: No MIME type validation — uses original filename
    // ISSUE 13: No file size limit
    // ISSUE 14: Stores in web root — directly accessible
    move_uploaded_file($_FILES['avatar']['tmp_name'], 'uploads/' . $filename);

    echo 'Avatar uploaded: ' . $filename;
    // ISSUE 15: XSS — filename not escaped
}

// ISSUE 16: Using mysqli without prepared statements throughout
// ISSUE 17: No Content-Security-Policy or security headers
?>
```

##### Vulnerability Checklist

Use this checklist to ensure you found all issues:

| # | Vulnerability Type | Description |
|---|-------------------|-------------|
| 1 | CSRF | No session management, no CSRF tokens |
| 2 | Information Disclosure | Database error message exposed to user |
| 3 | SQL Injection | User input directly in SELECT query |
| 4 | XSS | Username and email output without escaping |
| 5 | SQL Injection | User input directly in login query |
| 6 | Insecure Auth | Passwords compared as plaintext |
| 7 | Session Fixation | No `session_regenerate_id()` after login |
| 8 | Information Disclosure | "Wrong password for user: X" reveals username exists |
| 9 | SQL Injection | User input directly in UPDATE query |
| 10 | CSRF | No CSRF token on profile update form |
| 11 | XSS | Bio output not escaped |
| 12 | File Upload | No MIME type validation with `finfo` |
| 13 | File Upload | No file size limit |
| 14 | File Upload | Files stored in publicly accessible directory |
| 15 | XSS | Uploaded filename echoed without escaping |
| 16 | SQL Injection | Using `mysqli` queries without prepared statements |
| 17 | Security Headers | No security-related HTTP headers |

##### Expected Output — `security_audit.md`

```markdown
# Security Audit Report — vulnerable.php

## Vulnerability #1: CSRF — Missing Session Management
- **Lines:** 1-2
- **Type:** CSRF / Authentication Bypass
- **Impact:** Without session management, there is no authentication. Any
  form submission could be forged by an attacker.
- **Fix:** Add `session_start()` at the top. Add CSRF tokens to all forms
  and validate them on POST.

## Vulnerability #2: Information Disclosure — Database Error
- **Lines:** 6-8
- **Type:** Information Disclosure
- **Impact:** Reveals database connection details (host, username, database name)
  to attackers, helping them plan further attacks.
- **Fix:** Log errors to a file; show a generic message to users.

(continue for all 17 vulnerabilities...)
```

##### Self-Check

- [ ] All 17 vulnerabilities identified and documented in `security_audit.md`
- [ ] `secure_version.php` uses PDO with prepared statements for ALL queries
- [ ] All output is escaped with `htmlspecialchars()`
- [ ] CSRF tokens are present on all forms and validated on POST
- [ ] `password_hash()` / `password_verify()` used instead of plaintext
- [ ] `session_regenerate_id(true)` called after login
- [ ] Login error message is generic (no username disclosure)
- [ ] File upload validates MIME with `finfo_file()`, limits size, randomizes filename
- [ ] Security headers set (Content-Type-Options, X-Frame-Options, etc.)

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and security features work | 4 | ☐ |
| **Exercise B** submitted and file upload is secure | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if CSRF, prepared statements, htmlspecialchars all used correctly
- Deduct 2 pts if file does not run or security features missing
- Deduct 1 pt if upload validation incomplete or .htaccess missing

### 14.2 Homework 14 → `week-14/homework/`

#### Overview

Perform a **comprehensive security audit and hardening** of your Product Management System. This assignment focuses on identifying and mitigating the most common web application vulnerabilities — CSRF, XSS, SQL injection, insecure file uploads, and brute-force attacks. You will also document every security measure in a checklist. Treat this as a real-world security review of your own codebase.

#### Requirements

##### Functional Requirements

1. **CSRF Protection on ALL Forms**
   - Generate a unique CSRF token per session and embed it as a hidden field in **every** form (login, register, create/edit product, create/edit category, change password, profile update).
   - Validate the token on every POST request before processing.
   - If the token is missing or invalid, reject the request with a `403 Forbidden` response.

2. **Output Escaping**
   - Audit every view file: **all** user-generated or database-sourced output must be wrapped in `htmlspecialchars($value, ENT_QUOTES, 'UTF-8')`.
   - Check for any place where raw output might occur (table cells, form values, page titles, error messages, image `alt` attributes, etc.).

3. **SQL Injection Prevention**
   - Verify that **every** database query uses **prepared statements** with bound parameters.
   - Search for and eliminate any string concatenation or variable interpolation inside SQL queries.
   - If using PDO, confirm `PDO::ATTR_EMULATE_PREPARES` is set to `false`.

4. **Security Headers**
   - Add the following HTTP headers to every response (in your bootstrap or layout):

   ```php
   header('X-Content-Type-Options: nosniff');
   header('X-Frame-Options: DENY');
   header('X-XSS-Protection: 1; mode=block');
   header('Referrer-Policy: strict-origin-when-cross-origin');
   header('Content-Security-Policy: default-src \'self\'; style-src \'self\' \'unsafe-inline\' https://cdn.jsdelivr.net; script-src \'self\' https://cdn.jsdelivr.net');
   ```

5. **Rate Limiting on Login**
   - Implement rate limiting on the login endpoint: **maximum 5 failed attempts per IP address within a 15-minute window**.
   - Store failed attempts in the database or in a file (`storage/ratelimit/`).
   - After 5 failures, display a message like "Too many login attempts. Please try again in X minutes." and block the login.
   - Reset the counter after a successful login.

6. **Secure File Upload Validation**
   - Validate uploaded files using **multiple methods**:
     - Check file extension against an allowlist (`.jpg`, `.jpeg`, `.png`, `.gif`).
     - Check MIME type with `finfo_file()` (not just `$_FILES['type']`).
     - Check file size (max 2 MB).
     - Verify the file is actually an image using `getimagesize()`.
   - Rename uploaded files to prevent path traversal (e.g., use `uniqid()` or `bin2hex(random_bytes(16))`).
   - Store uploads **outside** the web root if possible, or protect the uploads directory with `.htaccess` to prevent script execution.

7. **Security Checklist Document**
   - Create a `SECURITY_CHECKLIST.md` file documenting every security measure implemented, organized by category.

##### Security Checklist Template (`SECURITY_CHECKLIST.md`)

```markdown
# Security Checklist — Product Management System

## 1. CSRF Protection
- [ ] Token generated per session
- [ ] Token embedded in all forms
- [ ] Token validated on all POST requests

## 2. XSS Prevention
- [ ] All output escaped with htmlspecialchars()
- [ ] List of files audited: ...

## 3. SQL Injection Prevention
- [ ] All queries use prepared statements
- [ ] PDO emulate prepares disabled
- [ ] List of models/queries verified: ...

## 4. Security Headers
- [ ] X-Content-Type-Options: nosniff
- [ ] X-Frame-Options: DENY
- [ ] X-XSS-Protection
- [ ] Referrer-Policy
- [ ] Content-Security-Policy

## 5. Rate Limiting
- [ ] Max 5 login attempts per 15 minutes
- [ ] Lockout message displayed
- [ ] Counter resets on success

## 6. File Upload Security
- [ ] Extension allowlist
- [ ] MIME type validation with finfo
- [ ] Image verification with getimagesize()
- [ ] Randomized file names
- [ ] Upload directory protected

## 7. Authentication Security
- [ ] password_hash() with PASSWORD_DEFAULT
- [ ] session_regenerate_id() on login
- [ ] Session timeout / expiry
- [ ] Remember-me tokens hashed in DB

## 8. Additional Measures
- [ ] Error messages don't leak sensitive info
- [ ] Database credentials in config (not in code)
- [ ] display_errors = Off in production
```

#### Deliverables

| File | Description |
|------|-------------|
| `app/core/Csrf.php` | CSRF token generation and validation helper class |
| `app/core/Security.php` | Security headers middleware/helper |
| `app/core/RateLimiter.php` | Login rate limiting class |
| Updated `app/core/Auth.php` | Integrated CSRF validation, rate limit check |
| Updated `app/controllers/AuthController.php` | CSRF and rate limiting on login/register |
| Updated all `app/views/**/*.php` | CSRF tokens in all forms; `htmlspecialchars()` on all output |
| Updated `app/models/**/*.php` | Verified prepared statements; PDO emulate prepares = false |
| Updated `public/index.php` or `app/core/Router.php` | Security headers sent on every response |
| Updated file upload logic | Multi-method validation, randomized names, upload protection |
| `SECURITY_CHECKLIST.md` | Complete security documentation with all measures listed |
| `README.md` | Updated setup instructions noting security features |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| CSRF Protection | 30 | CSRF tokens generated and validated on every form/POST; missing/invalid tokens rejected; covers all CRUD operations and auth forms |
| Output Escaping | 25 | `htmlspecialchars()` applied consistently to all dynamic output in all views; no raw output of user data anywhere in the application |
| Security Headers | 20 | All required headers set on every response; CSP configured to allow only necessary sources; headers verified via browser DevTools |
| Rate Limiting | 15 | Login limited to 5 attempts per 15 min per IP; lockout message with remaining time; counter resets on success; works correctly under testing |
| Documentation | 10 | `SECURITY_CHECKLIST.md` is complete, accurate, and matches the actual implementation; each item checked off corresponds to real code |

#### Tips

- **Start by auditing your existing code**: open every view file and search for any `echo`, `<?=`, or `<td>` that outputs data from the database or user input without `htmlspecialchars()`.
- **CSRF implementation is straightforward**: create a token with `bin2hex(random_bytes(32))`, store it in `$_SESSION['csrf_token']`, and include `<input type="hidden" name="csrf_token" value="<?= $_SESSION['csrf_token'] ?>">` in every form. Validate with `hash_equals()`.
- **For rate limiting**, a simple file-based approach works:

  ```php
  // storage/ratelimit/{ip_address}.json
  // Store: { "attempts": [...timestamps...], "locked_until": timestamp }
  ```

  Clean up old entries on each check to prevent disk bloat.

- **`finfo_file()`** is the correct way to check MIME types — do not trust `$_FILES['file']['type']` as it is client-supplied and easily spoofed.
- **Test your security measures**: try submitting a form without a CSRF token (should fail), try outputting `<script>alert('xss')</script>` in a product name (should display as text, not execute), try logging in 6 times rapidly (should lock out).
- **Use `hash_equals()`** for comparing CSRF tokens and remember-me tokens to prevent timing attacks.
- **`display_errors = Off`** in `php.ini` for production — errors should be logged, not shown to users.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your hardened Product Management System open in the browser.
- One vulnerability you fixed (CSRF, XSS, or SQL injection): show the "before" pattern in code, then the "after" pattern.
- The attack rejected live — e.g., submitting a form without a CSRF token and showing the 403 response.
- (Optional) A quick flash of your `SECURITY_CHECKLIST.md` summarizing everything you hardened.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

## Week 15 — jQuery and AJAX

➡️ After the midterm — same repo, folder and video rules; graded under the end-of-course components.

| Item | Details |
|---|---|
| Read before class | `ebook/15-jquery-and-ajax.md` |
| In-class exercise | Save to `week-15/exercise/` — the files named in Exercises A–C below (single-file name used on the sheet: `session15_exercise.html` (and related `.php` files)) |
| Homework | Save to `week-15/homework/` — `product_app/` |
| Deadline | Exercise 15 and Homework 15: **Sunday 23:59 of Week 16** (unless the instructor announces otherwise) |
| Videos | 2 — `INS3064 \| W15 \| Exercise \| ...` and `INS3064 \| W15 \| Homework 15 \| ...` |
| Full sheets (starter code, expected output) | `exercises/session-15/exercise.md` · `homework/session-15/homework.md` |

### 15.1 In-class exercise → `week-15/exercise/`

#### Learning Objectives

- Select DOM elements with jQuery selectors and modify them with DOM manipulation methods
- Attach event handlers with `.on()` and use event delegation for dynamic content
- Build interactive UI components (accordion, tabs, modal) with jQuery
- Send asynchronous HTTP requests with `$.ajax()`, `$.get()`, and `$.post()`
- Implement real-time search that queries a PHP backend without page reload

---

#### Exercise A: Interactive UI with jQuery (Required)

##### Task Description

Build three interactive UI components — an **accordion menu**, a **tab navigation**, and a **modal popup** — using jQuery for DOM manipulation and event handling. No page reloads; everything happens with JavaScript.

Create two files:

```
jquery_ui/
├── index.html    ← All three UI components on one page
└── style.css     ← Styling for all components
```

##### Step-by-Step Instructions

**Part 1: Accordion Menu**

1. Create an accordion with 4 sections (e.g., "PHP Basics", "MySQL", "Sessions", "jQuery").
2. Each section has a clickable header and a hidden content panel.
3. When a header is clicked:
   - Toggle its content panel (slide down if closed, slide up if open).
   - Close all other panels (only one open at a time).
4. Add a CSS class `active` to the currently open header.

**Part 2: Tab Navigation**

1. Create a tab bar with 3 tabs (e.g., "Overview", "Features", "Contact").
2. Each tab has a corresponding content panel.
3. When a tab is clicked:
   - Show the matching panel, hide all others.
   - Add a CSS class `active` to the selected tab.
4. On page load, show the first tab by default.

**Part 3: Modal Popup**

1. Create a button "Open Modal" that opens a centered popup overlay.
2. The modal contains a title, some text, and a "Close" button.
3. The modal can be closed by:
   - Clicking the "Close" button.
   - Clicking the dark overlay outside the modal.
   - Pressing the Escape key.
4. Add a fade-in / fade-out animation.

##### Self-Check

- [ ] Accordion: clicking a header toggles its panel and closes others
- [ ] Accordion: only one panel is open at a time
- [ ] Accordion: `active` class is toggled on the clicked header
- [ ] Tabs: clicking a tab shows the matching panel and hides others
- [ ] Tabs: first tab is active on page load
- [ ] Tabs: `data-tab` attribute links buttons to panels
- [ ] Modal: opens on button click with fade-in
- [ ] Modal: closes on X button, overlay click, and Escape key
- [ ] All interactions use jQuery (`$()`, `.on()`, `.slideToggle()`, `.fadeIn()`)

---

#### Exercise B: AJAX Product List (Required)

##### Task Description

Build a product list that loads data from a PHP API using AJAX — **no page reloads**. Users can view products, add new products via a form, and delete products with a confirmation dialog. All data exchange uses JSON.

Create the following files:

```
ajax_app/
├── index.html        ← Frontend (jQuery + AJAX)
├── api.php           ← JSON API endpoint
├── config.php        ← Database connection
└── style.css         ← Styling
```

##### Step-by-Step Instructions

1. Create `config.php`:
   - PDO connection to a database.
   - Create a `products` table: `id`, `name`, `price`, `stock`, `created_at`.
   - Seed 4 sample products.

2. Create `api.php`:
   - This is a JSON API that handles three actions based on `$_GET['action']` or `$_POST['action']`:
     - `list` (GET): returns all products as JSON.
     - `add` (POST): accepts `name`, `price`, `stock` via POST. Validates inputs. Inserts into DB. Returns `{"success": true, "id": newId}` or `{"success": false, "errors": [...]}`.
     - `delete` (POST): accepts `id` via POST. Deletes the product. Returns `{"success": true}` or `{"success": false, "error": "..."}`.
   - Always set `Content-Type: application/json` header.
   - Use prepared statements for all queries.

3. Create `index.html`:
   - On page load, call the API to fetch products and render them as cards or table rows.
   - Show a loading indicator while the AJAX request is in progress.
   - Display product name, price (formatted), stock, and a "Delete" button for each.
   - Include a form at the top to add a new product (name, price, stock).
   - On form submit, prevent the default submit, send data via AJAX POST to `api.php?action=add`.
   - On success: clear the form, re-fetch the product list.
   - On delete click: show a `confirm()` dialog ("Delete [product name]?"), then send AJAX POST to `api.php?action=delete`.
   - On success: remove the product from the DOM or re-fetch the list.

##### Self-Check

- [ ] Products load via `$.ajax()` GET request to `api.php?action=list`
- [ ] Loading indicator shows while products are being fetched
- [ ] Products are rendered dynamically with jQuery (not server-rendered HTML)
- [ ] Add form submits via `$.ajax()` POST with `e.preventDefault()`
- [ ] After adding, the form clears and the product list refreshes
- [ ] Delete button shows `confirm()` dialog before sending the request
- [ ] After deleting, the product list refreshes
- [ ] Event delegation (`$(document).on(...)`) is used for delete buttons
- [ ] All output rendered in the DOM is escaped to prevent XSS
- [ ] API returns proper JSON with `Content-Type: application/json`

---

#### Exercise C: Live Search with Debounce (Challenge/Bonus)

##### Task Description

Implement a **real-time search** feature that queries the PHP backend as the user types. To avoid flooding the server with requests, use a **debounce** technique — only send the AJAX request after the user stops typing for 300ms.

##### Step-by-Step Instructions

1. Create `search.php` (API endpoint):
   - Accept a `q` query parameter.
   - Search the `products` table where `name LIKE :query` (using prepared statements).
   - Return results as JSON: `{"success": true, "products": [...], "count": N}`.
   - If `q` is empty, return all products.

2. Add a search box to `index.html`:
   - Add an `<input type="text" id="search-input" placeholder="🔍 Search products...">` above the product list.
   - Add a `<div id="search-results-info">` to show "Showing X of Y products".

3. Implement the debounce function in JavaScript:
   ```javascript
   function debounce(func, delay) {
       var timer;
       return function () {
           var context = this;
           var args = arguments;
           clearTimeout(timer);
           timer = setTimeout(function () {
               func.apply(context, args);
           }, delay);
       };
   }
   ```

4. Attach a debounced `keyup` handler to the search input:
   - On each keyup (after 300ms delay), send an AJAX GET to `search.php?q=...`.
   - Render the returned products (reuse `renderProducts()` from Exercise B).
   - Show a "Searching..." indicator while the request is in flight.
   - Show "No products found" if the result set is empty.
   - Highlight the matching text in product names (wrap in `<mark>` tags).

5. Implement server-side highlighting:
   - In `search.php`, return the raw name and let the client highlight.
   - OR: wrap matching text in `<mark>` tags server-side before returning.

##### Self-Check

- [ ] Search input triggers AJAX request to `search.php?q=...`
- [ ] Debounce delays the request by 300ms after the user stops typing
- [ ] "Searching..." indicator shows while the request is in flight
- [ ] Results display the count: "Showing X result(s) for ..."`
- [ ] Matching text is highlighted with `<mark>` tags
- [ ] Empty search shows all products
- [ ] No results shows a "No products found" message
- [ ] `search.php` uses prepared statements for the LIKE query
- [ ] Rapid typing does not send multiple simultaneous requests (debounce works)

---

#### Grading (10 points)

| Criteria | Points | Check |
|----------|--------|-------|
| **Exercise A** submitted and UI components work | 4 | ☐ |
| **Exercise B** submitted and AJAX CRUD works | 4 | ☐ |
| **Exercise C** submitted *(bonus)* | 2 | ☐ |
| **Total** | **10** | |

**Grading notes:**
- Full marks if jQuery UI components work, AJAX CRUD functions, JSON responses correct
- Deduct 2 pts if file does not run or AJAX doesn't work
- Deduct 1 pt if live search is missing or event delegation not used

### 15.2 Homework 15 → `week-15/homework/`

#### Overview

Enhance your Product Management System with **AJAX-powered features** using jQuery. The goal is to make the application feel more dynamic and responsive by eliminating unnecessary full-page reloads. You will build JSON API endpoints in PHP and consume them with jQuery AJAX calls on the front end. This assignment demonstrates how modern web applications provide a smooth, single-page-like user experience.

#### Requirements

##### Functional Requirements

1. **Product List Without Page Reload**
   - Load the product list dynamically via AJAX when the page first loads.
   - Render product rows using jQuery (append HTML to the table body, or use a template).
   - Display product images, category name, price, and action buttons.

2. **Add Product via AJAX**
   - Open a modal or inline form to add a new product.
   - Submit the form via AJAX (POST request with `FormData` to support file upload).
   - On success: add the new product row to the table without reloading, close the modal, show a success notification.
   - On failure: display validation errors in the form without reloading.

3. **Delete Product via AJAX**
   - Each product row has a "Delete" button.
   - On click, show a confirmation dialog (`confirm()` or a Bootstrap modal).
   - On confirmation, send an AJAX DELETE request (or POST with `_method=DELETE`).
   - On success: remove the row from the table with a fade-out animation, show a success notification.
   - On failure: show an error notification.

4. **Live Search with Debounce**
   - Add a search input above the product table.
   - On every keystroke, send an AJAX request to search products by name.
   - **Implement debounce (300ms)** — only send the request 300ms after the user stops typing.
   - Display matching results in the product table.
   - If the search input is empty, load all products.

5. **Category Filter Without Reload**
   - Add a category dropdown filter above the product table.
   - When the user selects a category, send an AJAX request to filter products.
   - Combine with live search (both search term and category filter applied together).

6. **Loading Spinner**
   - Display a loading spinner or indicator during every AJAX request.
   - Hide it when the request completes (both success and error).
   - Use CSS animations or a spinner library.

7. **Error Handling**
   - Handle AJAX errors gracefully: show a user-friendly error notification for network failures, server errors (500), or unexpected responses.
   - Implement a retry mechanism or at minimum a clear "Something went wrong. Please try again." message.

8. **JSON API Endpoints in PHP**
   - Create dedicated API endpoints (or modify existing controllers to respond with JSON when an AJAX request is detected).

   | Endpoint | Method | Response |
   |----------|--------|----------|
   | `/api/products` | GET | JSON array of products (supports `?search=` and `?category_id=`) |
   | `/api/products` | POST | Create product; return JSON `{success: true, product: {...}}` |
   | `/api/products/{id}` | DELETE | Delete product; return JSON `{success: true}` |
   | `/api/categories` | GET | JSON array of categories |

   - All JSON responses must follow a consistent format:

   ```json
   {
       "success": true,
       "data": { ... },
       "message": "Product created successfully"
   }
   ```

   or on error:

   ```json
   {
       "success": false,
       "errors": { "name": "Name is required", "price": "Price must be a number" },
       "message": "Validation failed"
   }
   ```

##### Technical Requirements

- Use **jQuery** (include via CDN: `<script src="https://code.jquery.com/jquery-3.7.1.min.js">`).
- Use `$.ajax()` or shorthand methods (`$.get()`, `$.post()`) — not `fetch()` API.
- Set the `X-Requested-With: XMLHttpRequest` header on AJAX requests so the server can detect AJAX.
- PHP endpoints should return `Content-Type: application/json` with `json_encode()`.
- Maintain CSRF protection on all AJAX POST/DELETE requests (send token in request header or body).
- The application must still work (with degraded experience) if JavaScript is disabled — i.e., keep the non-AJAX form submissions as a fallback, or acknowledge this is a progressive enhancement.

##### Updated Folder Structure

```
product_app/
├── public/
│   ├── index.php
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js           # NEW — all jQuery/AJAX code
│   └── uploads/
├── app/
│   ├── core/
│   │   ├── Database.php
│   │   ├── Router.php
│   │   ├── Auth.php
│   │   ├── Csrf.php
│   │   └── Security.php
│   ├── controllers/
│   │   ├── AuthController.php
│   │   ├── UserController.php
│   │   ├── CategoryController.php
│   │   ├── ProductController.php
│   │   └── ApiController.php  # NEW — JSON API endpoints
│   ├── models/
│   │   ├── UserModel.php
│   │   ├── CategoryModel.php
│   │   └── ProductModel.php
│   └── views/
│       ├── layout.php         # Updated — include jQuery + app.js
│       ├── auth/
│       ├── user/
│       ├── categories/
│       └── products/
│           ├── index.php      # Updated — empty table body, JS renders rows
│           └── _product_row.php  # NEW — partial for AJAX row rendering
├── config/
│   └── database.php
├── sql/
│   └── schema.sql
└── README.md
```

#### Deliverables

| File | Description |
|------|-------------|
| `public/js/app.js` | jQuery code: AJAX CRUD, live search with debounce, category filter, loading spinner, error handling |
| `app/controllers/ApiController.php` | JSON API endpoints for products and categories |
| Updated `app/views/products/index.php` | Product list page with search input, category filter dropdown, empty table body for AJAX, loading spinner HTML |
| Updated `app/views/layout.php` | Includes jQuery CDN and `app.js`; spinner overlay HTML |
| Updated `public/css/style.css` | Spinner animation styles, notification styles, modal styles |
| Updated `app/core/Router.php` | Routes for `/api/products`, `/api/categories` |
| All previous Homework 14 files | Existing functionality preserved with CSRF and security measures |
| `README.md` | Updated setup instructions |

#### Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| AJAX CRUD Operations | 30 | Product list loads via AJAX; add product works with modal + AJAX (including file upload); delete product removes row with animation; no full-page reloads for CRUD |
| Live Search | 25 | Search input triggers AJAX after 300ms debounce; results update table dynamically; combined with category filter; empty search restores full list |
| Error Handling | 20 | AJAX failures show user-friendly notifications; network errors handled; validation errors displayed in form; server errors (non-200) caught and reported |
| User Experience | 15 | Loading spinner visible during requests; smooth animations (fade-in/fade-out); success notifications auto-dismiss; modal forms close properly; responsive design maintained |
| JSON API Design | 10 | Consistent JSON response format (`success`, `data`, `message`, `errors`); proper HTTP status codes (200, 201, 400, 404, 500); correct `Content-Type: application/json` header; API routes follow RESTful conventions |

#### Tips

- **Start with the API endpoints**: build and test `ApiController` with tools like browser DevTools (Network tab) or curl before writing any jQuery code. Ensure each endpoint returns valid JSON.
- **Debounce implementation** is simple:

  ```javascript
  let searchTimer;
  $('#search-input').on('keyup', function() {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function() {
          loadProducts(); // your AJAX function
      }, 300);
  });
  ```

- **For file upload with AJAX**, use `FormData`:

  ```javascript
  let formData = new FormData($('#product-form')[0]);
  formData.append('csrf_token', csrfToken);
  $.ajax({
      url: '/api/products',
      method: 'POST',
      data: formData,
      processData: false,
      contentType: false,
      ...
  });
  ```

- **CSRF token with AJAX**: include the token in a custom header (e.g., `X-CSRF-Token`) on every AJAX request. You can set a default header for all jQuery AJAX calls:

  ```javascript
  $.ajaxSetup({
      headers: { 'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content') }
  });
  ```

  Add `<meta name="csrf-token" content="<?= $_SESSION['csrf_token'] ?>">` in your layout `<head>`.

- **Loading spinner**: create a simple overlay div that you `.show()` before the AJAX call and `.hide()` in the AJAX `complete` callback (not just `success` — also handles errors).

- **Keep the non-AJAX forms as fallback**: your `ProductController` should still handle standard form submissions. The `ApiController` handles AJAX requests separately. This way, the app works without JavaScript.

- **Test edge cases**: empty search, search with no results, delete the last product on a page, add a product with invalid data, lose network connection during an AJAX call.

#### Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your app open in the browser with the DevTools **Network** tab visible.
- Typing in the live search box, with the results updating without a page reload.
- The debounced requests in the Network tab — one request per pause, not one per keystroke.
- One XHR request clicked open, showing the JSON response your PHP endpoint returned.
- How jQuery renders that JSON into the table — point at the AJAX success handler in your code.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.

---

# Part 12 — FAQ and troubleshooting

**Can I name my repository differently, e.g. `ins3064_22070123` or `PHP-Homework`?**
No. Use exactly `INS3064-<StudentID>`. If you already have a repository, rename it (Part 3.2) and submit the link again.

**I already submitted some weeks in another structure. Do I lose marks?**
Move the files into `week-NN/exercise/` and `week-NN/homework/` with `git mv`, update the READMEs and push. The structure is checked at grading time.

**Do I need two videos every week?**
Yes, for Weeks 1–7 and 9–15: one for the in-class exercise and one for the homework. Week 8 has none.

**Can I upload the video to Google Drive instead of YouTube?**
No. All videos go into your YouTube playlist so the grader can watch them in order.

**Can I narrate in Vietnamese?**
English narration is preferred. Titles, descriptions, READMEs and code comments must be in English.

**My page shows a blank screen.**
Turn on error display while developing: put `ini_set('display_errors', 1); error_reporting(E_ALL);` at the top of the file, or check `C:\xampp\apache\logs\error.log`.

**phpMyAdmin says "Access denied" or MySQL will not start.**
Default XAMPP login is user `root` with an empty password. If MySQL will not start, another MySQL service may be using port 3306 — stop it in *Services*, or change the port in XAMPP → MySQL → *Config* → `my.ini`.

**My SQL file fails half way.**
Run it from the top in a clean state: begin with `DROP DATABASE IF EXISTS ...; CREATE DATABASE ...; USE ...;`, and create parent tables before child tables that reference them.

**`git push` asks for a password and rejects it.**
GitHub no longer accepts account passwords. Sign in through the browser prompt (Git Credential Manager), or create a Personal Access Token and use it as the password.

**I pushed a password or secret by mistake.**
Change that password immediately, remove it from the code, and tell the lecturer. Do not force-push over a submitted deadline.

**Can I use AI tools or code from the internet?**
You must understand and be able to explain every line you submit — the video and possible oral checks test exactly that. AI tools and the internet are **not** allowed in the exams.

---

# Part 13 — Final checklists

## Every assignment

- [ ] Files in `week-NN/exercise/` or `week-NN/homework/`, with the exact names from the sheet
- [ ] Runs on localhost / phpMyAdmin with no errors or warnings
- [ ] English `README.md` in the folder (task, files, how to run, what I learned, video link)
- [ ] Code comments in English
- [ ] OBS video recorded, titled `INS3064 | WNN | ... | <StudentID>`, in the playlist, viewable while signed out
- [ ] Row added to the root `README.md` links table
- [ ] Committed and pushed before Sunday 23:59 of Week `NN+1`

## Midterm portfolio (Weeks 1–7)

- [ ] Repository `INS3064-<StudentID>` exists (or the old one is renamed and resubmitted)
- [ ] `week-01` … `week-07`, each with `exercise/`, `homework/` and READMEs
- [ ] 7 exercises + 7 homework pushed
- [ ] 14 videos in the playlist `INS3064 - <StudentID> - <Full Name>`
- [ ] Root `README.md` links table complete
- [ ] Repository URL and playlist URL in the class Google Sheet

Good luck, and commit early, commit often.
