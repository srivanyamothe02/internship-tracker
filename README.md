# Internship Tracker

A MERN application for students applying to many internships: it keeps each application's company, role, status, deadline and notes in one place.

## Features
- Add, edit and delete applications
- Change status inline: Applied, Assessment, Interview, Offer, Rejected
- Count of applications per status
- Search by company or role, filter by status
- Validation in both the browser and the API, with readable error messages

## Technologies
MongoDB, Mongoose, Express 5, React 19, Vite, Node.js (22.9+), Node's built-in test runner.

## Architecture
```
React (Vite, :5173) --/api proxy--> Express (:5000) --Mongoose--> MongoDB

server/src/  routes/  validation/  models/  middleware/  app.js  index.js
client/src/  api/  components/  App.jsx
```

| Method | Endpoint | Purpose | Responses |
|---|---|---|---|
| GET | /api/applications?status=&search= | List | 200 |
| GET | /api/applications/stats | Count per status | 200 |
| POST | /api/applications | Create | 201, 400 |
| PUT | /api/applications/:id | Replace | 200, 400, 404 |
| DELETE | /api/applications/:id | Delete | 204, 400, 404 |

## Setup
You need Node.js 22.9+ and MongoDB (local, or a MongoDB Atlas connection string).

```bash
git clone <your-repo-url>
cd <repo-folder>
cd server && npm install && cp .env.example .env   # edit MONGODB_URI if needed
cd ../client && npm install
```

## Run
```bash
cd server && npm run dev    # terminal 1
cd client && npm run dev    # terminal 2, then open http://localhost:5173
```

## Test
```bash
cd server && npm test
```
Unit tests cover validation and search escaping. API and UI workflows are checked manually using [docs/TESTING.md](docs/TESTING.md).

## Known limitations
- No authentication: anyone who can reach the server can read and change data. Run it locally only.
- No pagination.
- No automated API or UI tests.
- The status list is defined separately in client and server.

## Screenshots
![Internship Tracker](docs/app.png)

## AI development experience
I used the Code0 (CodeZero) VS Code extension with a free OpenRouter model. I also used Claude to generate the initial project code and to guide setup and fixes.

Code0 activities (details in [docs/CODE0_LOG.md](docs/CODE0_LOG.md)):

1. *Understanding the application:* Code0 explained how data travels from the form to MongoDB. I checked its explanation against the files.
2. *Deadline highlighting:* Code0 planned the feature. It marked the first step done, but the code was not in the file, and it then hit the free daily limit. I added the code with Claude's help and tested it.
