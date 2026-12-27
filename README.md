# Online Course Platform — MEAN Stack

A responsive online course administration platform built with Angular, Node.js, Express and MongoDB.

## Features
- Course create, read, update and delete (CRUD)
- Course title, instructor, category, level, duration, price, enrollment count, description and publication status
- Search by course title or instructor
- Filter by category
- Dashboard statistics
- Angular form validation and MongoDB schema validation
- Responsive dashboard layout
- REST API health endpoint

## Requirements
- Node.js 20.19+ (Node.js 22 LTS recommended)
- npm
- MongoDB Atlas account

## Setup
1. Extract this project.
2. Open the project root folder in VS Code.
3. Run `npm install`.
4. Run `npm install --prefix frontend/online-course-platform`.
5. Copy `.env.example` to `.env`.
6. Put your MongoDB connection string in `.env` as `MONGODB_URI=...`, using database name `OnlineCourseDB`.
7. Run `npm run build`.
8. Run `npm start`.
9. Open `http://localhost:5000`.

## API
- `GET /api/health`
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`

## Vercel deployment
- Import the GitHub repository into Vercel.
- Framework Preset: Other
- Root Directory: `./`
- Build Command: `npm run build`
- Install Command: `npm install && npm install --prefix frontend/online-course-platform`
- Output Directory: `frontend/online-course-platform/dist/online-course-platform/browser`
- Add `MONGODB_URI` as a Production environment variable in Vercel.
- Keep `.env` out of GitHub. Never commit database passwords.
- Deploy and test `/api/health`, `/api/courses`, and the home page.

## Testing checklist
1. Open `/api/health` and confirm status is `ok`.
2. Create a course using Add Course.
3. Refresh and confirm it remains in the list.
4. Edit the course and save.
5. Search by title and instructor.
6. Filter by category.
7. Delete a test course.
8. Try submitting the form without required values and confirm validation.

## Security
Store the MongoDB URI only in local `.env` and Vercel environment variables. Do not commit credentials.
