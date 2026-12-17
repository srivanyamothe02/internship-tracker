# Code0 activity log

Fill in only what you actually did. Suggested tasks to try:

1. Ask Code0 to explain the request flow from the form to MongoDB.
2. Add an "upcoming deadlines" highlight (within 3 days).
3. Add pagination to GET /api/applications.
4. Write API tests for the create, update and delete routes.
5. Refactor the shared form fields into a component.

## Activity 1
- Task: Understand how a new application is saved
- Prompt I gave Code0: Explain how a new application travels from ApplicationForm.jsx to MongoDB, file by file.
- What it produced: The create and edit flow, from the form to MongoDB
- What I verified myself (and how): Opened each file and matched the function names and routes
- What I changed or rejected: Added the Vite proxy step and the list reload, which its summary did not show
- Final outcome: I can explain the request flow

## Activity 2
- Task: Highlight deadlines due within 3 days
- Prompt I gave Code0: In ApplicationList.jsx, highlight applications whose deadline is today or within the next 3 days...
- What it produced: A two-task plan; it marked the first task done, then hit the free daily limit
- What I verified myself (and how): Opened ApplicationList.jsx and found no new code; tested the finished feature in the browser
- What I changed or rejected: Told it to use styles.css; added the code myself with Claude's help
- Final outcome: Upcoming deadlines are highlighted