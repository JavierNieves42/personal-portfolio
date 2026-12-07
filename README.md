# Final portfolio — COMP 4005

Requires Node.js 22.13 or newer (built-in SQLite). No external npm packages needed.

Run `npm start`, then open http://localhost:3000. Do not use Live Server for the final version: it cannot serve the API.

## Deployment
Create a new GitHub repository and upload the contents of this folder (package.json, server.js, projects.db, public/). On Render create a Web Service linked to that repository, choose Node, set build command `npm install`, start command `npm start`, and select an available plan. Use Node 22 or newer. The server serves both the website and API on the same origin. GitHub Pages cannot execute Node. The bundled SQLite database is read-only in normal use; no persistent disk is needed for these seeded records. Confirm current hosting plan and URL in the dashboard.

## Verification
Open all eight pages, test theme, menu, skill filters and contact form. Open /api/projects to verify JSON. Open projects.db in DB Browser for SQLite, Browse Data > projects, and capture a screenshot. Run new Lighthouse accessibility audits on the deployed Contact, Skills and Projects pages; record actual scores and findings in the report. The old audit is historical only. Review the Experience page and add verified employment details if desired.
