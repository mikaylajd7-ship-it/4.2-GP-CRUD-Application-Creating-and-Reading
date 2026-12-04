# MEAN CRUD Booklist: Create and Read

Student: Mikayla Dickerson

This repository implements the ECPI Guided Practice for CRUD Create and Read using Angular, Node.js, Express, and MongoDB.

## Features
- Read: retrieve all book records from MongoDB through `GET http://localhost:8000/api`.
- Create: submit a validated book form to `POST http://localhost:8000/api/add-book`.
- Angular routes for `/books-list` and `/add-book`.
- Reactive form validation, success feedback, error handling, and a refreshed book list.
- Screenshots are stored in `screenshots/` at the repository root.

## Requirements
- Node.js and npm
- Angular CLI 16 compatible with the supplied starter project
- MongoDB Community Server and MongoDB Compass
- VS Code

## Database setup
1. Start the local MongoDB service.
2. Open MongoDB Compass and connect to `mongodb://localhost:27017`.
3. Create database `mean-booklist` and collection `books`.
4. Import the root `books.json` file into the `books` collection.

## Install and run
From the repository root:
```bash
npm install
cd node-rest-api
npm install
cd ..
npm start
```
The root `start` script launches Angular and the Express API together. Open `http://localhost:4200/`. The API listens on port `8000`.


