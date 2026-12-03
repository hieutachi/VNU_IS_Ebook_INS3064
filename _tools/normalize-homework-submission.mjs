import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.cwd());
const sessions = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15];
const localTests = {
  1: "Test it in the browser via `http://localhost/INS3064/session01/portfolio.php`.",
  2: "Test it in the browser via `http://localhost/INS3064/session02/grade_calculator.php`.",
  3: "Test each file in the browser via `http://localhost/INS3064/session03/`.",
  4: "Test by importing into phpMyAdmin (SQL tab).",
  5: "Test by importing into phpMyAdmin (SQL tab); run each query individually and compare the actual output with your expected results.",
  6: "Run the required PHP files in the local XAMPP environment and verify the output in a browser.",
  7: "Test by importing into phpMyAdmin (SQL tab).",
  9: "Test it in the browser via `http://localhost/INS3064/session09/calculator.php`.",
  10: "Test each file in the browser via `http://localhost/INS3064/contact_manager/`.",
  11: "Test each file in the browser via `http://localhost/INS3064/contact_manager/`; test the Database singleton first, then each component in isolation.",
  12: "Test each file in the browser via `http://localhost/INS3064/product_app/`; test image upload independently before integrating it into the product form.",
  13: "Test each file in the browser via `http://localhost/INS3064/product_app/`.",
  14: "Test each file in the browser via `http://localhost/INS3064/product_app/`.",
  15: "Test each file in the browser via `http://localhost/INS3064/product_app/`."
};

for (const n of sessions) {
  const nn = String(n).padStart(2, "0");
  const file = path.join(root, "homework", `session-${nn}`, "homework.md");
  let text = await readFile(file, "utf8");
  text = text.replace(/^> \*\*Due:\*\*[^\r\n]*$/m, (line) => {
    const match = line.match(/\|\s*\*\*(File|Files|Folder):\*\*\s*(.*)$/i) ?? line.match(/\|\s*(File|Files|Folder):\s*(.*)$/i);
    if (!match) return "> **Due:** Sunday 23:59 | See requirements and deliverables below.";
    const clean = match[2].replace(/`?homework-\d+\.zip`?\s+containing\s+/i, "");
    return `> **Due:** Sunday 23:59 | **${match[1]}:** ${clean}`;
  });
  const start = text.indexOf("## How to Submit");
  const next = text.indexOf("\n## ", start + 1);
  if (start < 0 || next < 0) throw new Error(`Invalid submission section in session ${nn}`);
  const submission = `

**Submit this homework through GitHub and the class Google Sheet. Do not submit a ZIP or use LMS for the hand-in.** Follow the deadline and access instructions announced by the instructor in the class Telegram group.

1. **Prepare and test your files.** Keep all required source/project files and supporting deliverables listed below. ${localTests[n]} Do not submit screenshots instead of source files.
2. **Push the work to GitHub.** Use the exact account and repository naming rule from the Telegram announcement; do not guess a username or repository name. Push this homework's required files and apply the announced access settings.
3. **Record a short narrated demo (1–2 minutes).** Show the items in the Video Checklist below while explaining what you built. Upload the video to your own YouTube channel or Google Drive and make the link viewable to the instructor. Test it as a viewer or while signed out.
4. **Put the video URL in the repository README.** Add a clearly labelled link, such as "Homework ${nn} demo", to the homework repository's README.md. Do not commit the video file itself.
5. **Enter both links in the class Google Sheet.** Use the Sheet shared in the Telegram announcement and enter the GitHub repository link and video link in the correct row and columns.
6. **Verify the submission.** Check the pushed files, repository README, viewable video URL, and both links in the correct Sheet row before the deadline.

> **Checklist:** required files are pushed to the correctly named GitHub repository · the repository README contains the working video URL · the instructor can view the video · both links are entered in the correct Google Sheet row. The exact GitHub name, Sheet URL, deadline, and access settings come from the instructor's Telegram announcement; do not guess them.
`;
  text = text.slice(0, start) + "## How to Submit\n" + submission + text.slice(next);
  await writeFile(file, text, "utf8");
}
console.log(`Updated ${sessions.length} graded homework submission sections.`);