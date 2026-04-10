# Campus Lost & Found System

A full-stack CRUD web application for managing lost and found items on a college campus. Students can report lost items, post found items, search records, filter results, update item status, and delete old entries.

## Tech Stack

- Frontend: React + Vite + Axios + CSS
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Architecture: REST API

## Folder Structure

```text
DBMS/
|-- client/
|-- server/
|-- README.md
```

## Features

- Create a lost or found item
- View all items in a card layout
- Filter by category
- Filter by status
- Search by title, description, or location
- Edit any item
- Delete any item
- Automatic `createdAt` and `updatedAt` timestamps

## Backend API Routes

- `POST /items` - create a new item
- `GET /items` - fetch all items
- `PUT /items/:id` - update an item
- `DELETE /items/:id` - delete an item

## How to Run Locally

### 1. Install MongoDB

Make sure MongoDB is installed and running locally on your machine.

Default connection used in this project:

```env
mongodb://127.0.0.1:27017/campus-lost-found
```

### 2. Setup the backend

Open a terminal in the `server` folder and run:

```bash
npm install
```

Create a `.env` file inside the `server` folder and copy:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campus-lost-found
```

Optional: insert sample data

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal in the `client` folder and run:

```bash
npm install
npm run dev
```

Vite will show a local URL such as:

```text
http://localhost:5173
```

Open it in the browser.

## Sample Data

The project includes sample seed data in:

- `server/src/seed/sampleData.js`

Example items:

- Black Wallet
- Scientific Calculator
- Database Systems Textbook

## Notes for Beginners

- The backend uses Express routes and controllers to keep code organized.
- Mongoose is used to define the item schema and talk to MongoDB.
- Axios is used on the frontend to call the REST API.
- Filtering and searching are done with query parameters in the `GET /items` route.

## Useful Commands

### Backend

```bash
npm run dev
npm start
npm run seed
```

### Frontend

```bash
npm run dev
npm run build
```

## Project Overview

This project is intentionally minimal and beginner-friendly so it is easy to understand, explain in class, and extend later with features like authentication, image upload, or user roles.
