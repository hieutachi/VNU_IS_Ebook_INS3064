/* Suggested study prompts grounded in the matching English chapter and
   schedule.md. These are not additional graded homework requirements. */
export const SESSION_GUIDANCE = {
  1: {
    before: "Start Apache in XAMPP, find htdocs, and skim the installation guide. Know which folder and localhost URL belong to your first page.",
    during: "Trace browser → server → response. Type the echo example, change its output, and compare the PHP file with the HTML sent to the browser.",
    after: "Recreate the first page without copying. Change a variable and reload through localhost; check that PHP executes rather than appearing as plain text.",
    checks: ["I can run my PHP page through localhost and explain why opening the file directly is different.", "I can embed PHP output in HTML and explain which work happens on the server."],
  },
  2: {
    before: "Reopen your Session 01 page. Review variables and basic output, then predict the result of a condition and a short loop before running them.",
    during: "Compare if/switch and for/while/foreach. Trace an array through a function and explain the value returned on each call.",
    after: "Build the weekly array-and-function script. Try an empty array and a boundary value; record the expected and actual output.",
    checks: ["I can choose a loop and explain when it stops.", "I can pass an array to a function and use its return value without relying on copied output."],
  },
  3: {
    before: "Review HTML form attributes and Session 02 conditions. Identify which input values should be required before writing a handler.",
    during: "Follow a request from form to handler. Compare GET and POST, validate on the server, and escape values when displaying them in HTML.",
    after: "Build the weekly form checkpoint. Test a normal submission, missing fields, and invalid values; make the feedback useful without losing safe input.",
    checks: ["I can explain why POST does not replace server-side validation.", "I can reject invalid input and display accepted text safely in an HTML page."],
  },
  4: {
    before: "Start MySQL in XAMPP and open phpMyAdmin. Review the difference between a database, a table, a row, and a column.",
    during: "Create tables in a practice database. Explain each column type and primary key, then inspect the structure in phpMyAdmin.",
    after: "Create the first three Club Hub tables from the weekly plan. Export a schema copy and check that your saved SQL recreates those tables in a separate practice database.",
    checks: ["I can choose a suitable data type and primary key for a table.", "I can recreate my practice tables from saved SQL rather than only using the interface."],
  },
  5: {
    before: "Load the chapter's practice database before running its examples. Keep it separate from your university homework database and your Club Hub project.",
    during: "Predict SELECT results, then add WHERE, ORDER BY, and LIMIT. Preview the intended rows before changing data in the practice database.",
    after: "Save the weekly eight-query checkpoint in a .sql file. Re-run it on your practice data and annotate what each result should contain.",
    checks: ["I can explain the difference between filtering rows and sorting results.", "I can scope an UPDATE or DELETE to the intended practice rows and verify the result."],
  },
  6: {
    before: "Review primary keys and the tables from Session 04. List the entities and relationships before deciding where foreign keys belong.",
    during: "Work through 1NF, 2NF, and 3NF with a small example. Draw the relationship before creating the matching foreign-key constraint.",
    after: "Produce the weekly ERD and sql/schema.sql checkpoint. Rebuild in a fresh practice database and compare the resulting relationships with the diagram.",
    checks: ["I can explain how a foreign key connects two tables.", "I can identify a repeated fact and explain how normalisation avoids update anomalies."],
  },
  7: {
    before: "Load the chapter's shop database and inspect its keys. Review SELECT and WHERE before combining tables.",
    during: "Compare INNER JOIN with LEFT JOIN on the same data. Explain one grouped result and distinguish WHERE from HAVING.",
    after: "Save a join-based report and an aggregate query for the weekly checkpoint. Verify a result manually, including a row with no matching related record.",
    checks: ["I can choose a JOIN based on whether unmatched rows should remain.", "I can explain what one output row represents in a GROUP BY result."],
  },
  8: {
    before: "Use the review chapter to list weak spots from Sessions 01–07. Practise both a PHP form and SQL queries, not just definitions.",
    during: "Work within the announced midterm time limit. Read each requirement, test small steps, and reserve time to check submitted files.",
    after: "Write down the patterns you could not recall and revisit the matching chapter. There is no graded Homework 08; do not invent a submission for this week.",
    checks: ["I can build and validate a small PHP form without a step-by-step template.", "I can solve a multi-table query and explain how I verified its result."],
  },
  9: {
    before: "Review conditions and functions. Locate your local PHP error log and distinguish a development diagnostic from a message shown to a user.",
    during: "Trace throw → catch with a small failing calculation. Inspect an error log and use debugging output only in your local development environment.",
    after: "Complete the weekly try/catch and error-log checkpoint. Trigger an expected failure locally and verify that a helpful user message and useful log entry are produced.",
    checks: ["I can explain which failure my catch block handles.", "I can log diagnostic detail without exposing internal paths or credentials to a user."],
  },
  10: {
    before: "Start Apache and MySQL and load the chapter's test database. Review SQL placeholders and keep local credentials out of shared code.",
    during: "Trace the PDO connection, prepare, execute, and fetch steps. Bind user-supplied values instead of concatenating them into SQL.",
    after: "Make events.php display live MySQL rows for the weekly checkpoint. Try an empty result and a failed connection; keep the response understandable and output escaped.",
    checks: ["I can explain how a prepared statement separates SQL from parameter values.", "I can fetch real rows and render them safely, including an empty result."],
  },
  11: {
    before: "Reopen a working PDO page and mark repeated layout and database code. Review function scope before moving responsibilities into classes.",
    during: "Follow one request through model, view, and controller. Extract a shared layout and explain what each file should and should not do.",
    after: "Apply shared header/footer includes for the weekly checkpoint. Compare the behavior before and after refactoring, including paths from nested pages.",
    checks: ["I can explain the responsibility of a model, a view, and a controller.", "I can reuse shared layout code without duplicating markup or breaking include paths."],
  },
  12: {
    before: "Review your schema, prepared statements, and shared layouts. Sketch the create, edit, and delete flow before adding more pages.",
    during: "Follow a validated POST through a write and redirect. Keep database operations, upload checks, and page rendering in their appropriate layers.",
    after: "Complete the weekly event CRUD checkpoint. Test valid input, invalid input, a missing record, and refreshing after a successful POST.",
    checks: ["I can explain how POST-redirect-GET avoids repeating a successful submission.", "I can test create, edit, and delete flows without leaving the interface in a broken state."],
  },
  13: {
    before: "Review HTTP requests and redirects. Identify which state belongs on the server and which cookie should only identify a session.",
    during: "Trace register → login → protected page → logout. Compare cookies and sessions, and check authentication before sending protected content.",
    after: "Build the weekly authentication checkpoint. Verify password hashing, session regeneration at login, logged-out access, and logout behavior on your own local app.",
    checks: ["I can explain the difference between a session identifier and server-side session data.", "I can prevent a logged-out request from viewing a protected page."],
  },
  14: {
    before: "Review your own local forms, prepared statements, output escaping, and authentication. List the inputs and state-changing actions that need protection.",
    during: "Map each defensive control to its purpose: parameter binding, context-appropriate output escaping, CSRF verification, password hashing, and upload validation.",
    after: "Review only your own local application. Verify that state-changing forms require valid CSRF tokens, passwords are hashed, and untrusted output is escaped; record the fixes.",
    checks: ["I can distinguish input validation, SQL parameter binding, and HTML output escaping.", "I can explain why a state-changing request needs CSRF protection as well as authentication."],
  },
  15: {
    before: "Review selectors, events, and the PHP request/response cycle. Open browser developer tools and locate the Network panel.",
    during: "Trace a jQuery event to a JSON endpoint and back to the DOM. Inspect status and response data, and plan loading, empty, and error feedback.",
    after: "Build the weekly live-search checkpoint on events.php. Verify that results change without a full reload and that the UI handles empty results and a failed request.",
    checks: ["I can explain the AJAX request and JSON response using the Network panel.", "I can update the page without reloading it and provide feedback when a request fails."],
  },
};