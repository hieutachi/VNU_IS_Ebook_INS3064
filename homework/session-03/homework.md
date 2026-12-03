# Homework 3: Dynamic Websites and Forms

> **Due:** Sunday 23:59 | **Files:** `register.php`, `survey.php`, `summary.php`

## How to Submit


**Submit this homework through GitHub and the class Google Sheet. Do not submit a ZIP or use LMS for the hand-in.** Follow the deadline and access instructions announced by the instructor in the class Telegram group.

1. **Prepare and test your files.** Keep all required source/project files and supporting deliverables listed below. Test each file in the browser via `http://localhost/INS3064/session03/`. Do not submit screenshots instead of source files.
2. **Push the work to GitHub.** Use the exact account and repository naming rule from the Telegram announcement; do not guess a username or repository name. Push this homework's required files and apply the announced access settings.
3. **Record a short narrated demo (1–2 minutes).** Show the items in the Video Checklist below while explaining what you built. Upload the video to your own YouTube channel or Google Drive and make the link viewable to the instructor. Test it as a viewer or while signed out.
4. **Put the video URL in the repository README.** Add a clearly labelled link, such as "Homework 03 demo", to the homework repository's README.md. Do not commit the video file itself.
5. **Enter both links in the class Google Sheet.** Use the Sheet shared in the Telegram announcement and enter the GitHub repository link and video link in the correct row and columns.
6. **Verify the submission.** Check the pushed files, repository README, viewable video URL, and both links in the correct Sheet row before the deadline.

> **Checklist:** required files are pushed to the correctly named GitHub repository · the repository README contains the working video URL · the instructor can view the video · both links are entered in the correct Google Sheet row. The exact GitHub name, Sheet URL, deadline, and access settings come from the instructor's Telegram announcement; do not guess them.

## Overview

In this assignment you will build a **multi-page Registration & Survey Form** application. This exercise covers HTML forms, the PHP superglobals `$_GET` and `$_POST`, server-side form validation, and session management. The application spans three pages that guide the user through registration, a short survey, and a final summary of all collected data.

## Requirements

### Functional Requirements

#### Page 1 — `register.php` (Registration Form)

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

#### Page 2 — `survey.php` (Survey Form)

- Only accessible if the registration session data exists; otherwise redirect back to `register.php`.
- A form with the following fields:
  - **Favorite Programming Language** — dropdown select (PHP, JavaScript, Python, Java, C++, Other).
  - **Experience Level** — radio buttons (Beginner, Intermediate, Advanced).
  - **Interests** — checkboxes (at least 5 options, e.g., Web Development, Mobile Apps, Data Science, Cybersecurity, AI/ML).
- On submission, validate that at least one interest is selected, then **merge** the survey data into the existing session and redirect to `summary.php`.

#### Page 3 — `summary.php` (Summary Page)

- Only accessible if the full session data exists; otherwise redirect back to `register.php`.
- Display **all collected data** from both the registration and survey in a clean, organized layout.
- Show a **"Thank you"** message with the user's name.
- Include a **"Start Over"** button/link that destroys the session and returns to `register.php`.

### Technical Requirements

- Use **`session_start()`** at the top of every page to maintain state across pages.
- Use the **`$_POST`** superglobal to receive form data (not `$_GET`).
- Validation must happen **server-side** (PHP); client-side validation with HTML5 attributes (`required`, `minlength`, etc.) is encouraged as a bonus but does **not** replace server-side checks.
- Use `header('Location: ...')` for redirects (remember: no output before `header()`).
- Sanitize user input using `htmlspecialchars()` before displaying it on the summary page to prevent XSS.
- Each file must be valid HTML5 with a consistent visual style (shared CSS or inline styles).

## Deliverables

| File | Description |
|------|-------------|
| `register.php` | Registration form with server-side validation and error display. |
| `survey.php` | Survey form that collects additional user preferences. |
| `summary.php` | Summary page displaying all collected data from registration and survey. |

## Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| **Functionality** | 40% | All three pages work correctly end-to-end; session carries data between pages; redirects function properly; the "Start Over" flow resets everything. |
| **Validation** | 25% | All fields are validated server-side; error messages are clear and specific; previously entered values are preserved on validation failure; email format and password match are enforced. |
| **User Experience (UX)** | 20% | Clean form layout; inline errors appear next to the relevant field; consistent styling across all three pages; the summary page is well-organized and readable. |
| **Code Quality** | 15% | Proper use of sessions; clean code structure with meaningful variable names; `htmlspecialchars()` used on output; appropriate comments. |

## Tips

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

## Resources

- [PHP Manual — Sessions](https://www.php.net/manual/en/book.session.php)
- [PHP Manual — $_POST](https://www.php.net/manual/en/reserved.variables.post.php)
- [PHP Manual — header()](https://www.php.net/manual/en/function.header.php)
- [PHP Manual — htmlspecialchars()](https://www.php.net/manual/en/function.htmlspecialchars.php)
- [W3Schools — PHP Form Handling](https://www.w3schools.com/php/php_forms.asp)

## Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- The full multi-page flow live: register → survey → summary/"Thank you" page.
- The user's name appearing on the summary page from the data just entered.
- One validation error live (e.g., an invalid email) and how your code detects and displays it.
- Where the session data is stored between pages — point at the `$_SESSION` usage in your code.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.
