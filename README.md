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

## Required screenshots
The `screenshots/` folder includes the starter book list, updated list with Add Book navigation, blank Add Book form, completed Add Book form using Mikayla Dickerson as the author, and the list after the new book is added. The included screenshots are illustrative mockups, not live captures from a browser connected to MongoDB. Replace them with actual VS Code/browser screenshots after running the app locally or in VCASTLE before submission if live captures are required.

## GitHub submission
Create a public repository named `CRUD-Create-Read-Booklist`, select the Node `.gitignore`, then upload/push this project. Add your instructor as a collaborator using the GitHub repository Settings > Collaborators page. The local project folder is ready to commit, but this package does not create a remote GitHub repository or invite a collaborator.
