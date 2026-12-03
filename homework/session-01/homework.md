# Homework 1: Introduction to PHP

> **Due:** Sunday 23:59 | **File:** `portfolio.php`

## How to Submit


**Submit this homework through GitHub and the class Google Sheet. Do not submit a ZIP or use LMS for the hand-in.** Follow the deadline and access instructions announced by the instructor in the class Telegram group.

1. **Prepare and test your files.** Keep all required source/project files and supporting deliverables listed below. Test it in the browser via `http://localhost/INS3064/session01/portfolio.php`. Do not submit screenshots instead of source files.
2. **Push the work to GitHub.** Use the exact account and repository naming rule from the Telegram announcement; do not guess a username or repository name. Push this homework's required files and apply the announced access settings.
3. **Record a short narrated demo (1–2 minutes).** Show the items in the Video Checklist below while explaining what you built. Upload the video to your own YouTube channel or Google Drive and make the link viewable to the instructor. Test it as a viewer or while signed out.
4. **Put the video URL in the repository README.** Add a clearly labelled link, such as "Homework 01 demo", to the homework repository's README.md. Do not commit the video file itself.
5. **Enter both links in the class Google Sheet.** Use the Sheet shared in the Telegram announcement and enter the GitHub repository link and video link in the correct row and columns.
6. **Verify the submission.** Check the pushed files, repository README, viewable video URL, and both links in the correct Sheet row before the deadline.

> **Checklist:** required files are pushed to the correctly named GitHub repository · the repository README contains the working video URL · the instructor can view the video · both links are entered in the correct Google Sheet row. The exact GitHub name, Sheet URL, deadline, and access settings come from the instructor's Telegram announcement; do not guess them.

## Overview

In this assignment you will create a **personal portfolio page** using PHP embedded in HTML. This is your first hands-on exercise with PHP — you will practice embedding PHP code inside HTML, using variables, the `echo` construct, and the built-in `date()` function. The result should be a single, self-contained PHP page that introduces who you are to the world.

## Requirements

### Functional Requirements

- Display your **personal information**: full name, student ID, a short bio (2–3 sentences), and a profile photo placeholder.
- Display your **education history** (at least 2 entries — e.g., high school, university).
- Display a list of **technical skills** (at least 4) with a simple self-assessed proficiency level (e.g., Beginner / Intermediate / Advanced).
- Display your **hobbies / interests** (at least 3).
- Include a **"Last updated"** timestamp at the bottom of the page generated dynamically using PHP's `date()` function (format: `d M Y, H:i`).
- Use **PHP variables** to store all personal data and **`echo`** (or `<?= ?>` shorthand) to output them into the HTML.

### Technical Requirements

- Deliver a **single file** named `portfolio.php`.
- The page must be valid HTML5 with a proper `<!DOCTYPE html>` declaration.
- Include **inline or embedded CSS** (inside a `<style>` block) to style the page — at minimum: a readable font, colored headings, card-style sections, and a consistent color scheme.
- Use **PHP string concatenation** or **variable interpolation** in at least two places.
- The page must render correctly when served by a local PHP server (e.g., `php -S localhost:8000`).
- No external CSS frameworks (Bootstrap, Tailwind, etc.) — write your own CSS.

## Deliverables

| File | Description |
|------|-------------|
| `portfolio.php` | Single PHP file containing HTML structure, embedded PHP for dynamic content, and embedded CSS styling. |

## Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| **Functionality** | 40% | All required sections are present, PHP variables are used for data, `date()` outputs a dynamic timestamp, and the page renders without errors. |
| **Code Quality** | 30% | Clean, well-indented code; meaningful variable names; proper PHP opening/closing tags; comments explaining major sections. |
| **Design & Styling** | 15% | Visually appealing layout with consistent colors, readable typography, and well-spaced card sections. |
| **Creativity** | 15% | Personal touches such as custom color themes, icons (using emoji or Unicode), a creative layout, or additional sections beyond the minimum. |

## Tips

- Start by writing the HTML skeleton first, then add PHP variables one section at a time.
- Use `<?php echo $variable; ?>` or the shorthand `<?= $variable ?>` to output PHP values inside HTML.
- Test frequently: run `php -S localhost:8000` in your project folder and view the page in a browser.
- Keep all data in PHP variables at the top of the file — this makes the code easier to read and modify.
- Example of `date()` usage:
  ```php
  <p>Last updated: <?= date('d M Y, H:i') ?></p>
  ```
- Use semantic HTML elements (`<header>`, `<main>`, `<section>`, `<footer>`) for better structure.

## Resources

- [PHP Manual — echo](https://www.php.net/manual/en/function.echo.php)
- [PHP Manual — date()](https://www.php.net/manual/en/function.date.php)
- [W3Schools — PHP Syntax](https://www.w3schools.com/php/php_syntax.asp)
- [MDN — HTML5 Semantic Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)

## Video Checklist — What to Show

In your 1–2 minute OBS recording, demonstrate **all** of the following on screen while narrating out loud:

- Your `portfolio.php` running at `http://localhost/...` with no errors.
- Which PHP variables feed your name, student ID, bio, and skills into the page.
- Your education history (at least 2 entries) and skills (at least 4) rendering from those variables.
- The dynamic `date()` "Last updated" timestamp at the bottom of the page and the format you used.
- A quick scroll through the main code file(s) in your editor so the grader sees the code is yours.
