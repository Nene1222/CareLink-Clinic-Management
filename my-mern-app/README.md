# My MERN App

This is a MERN stack application consisting of a backend built with Node.js and Express, and a frontend built with React.

## Project Structure

```
my-mern-app
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   └── config
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── App.js
│   │   ├── components
│   │   ├── pages
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up your MongoDB connection in `src/config/db.js`.

4. Start the backend server:
   ```
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend application:
   ```
   npm start
   ```

## Usage

- The backend API can be accessed at `http://localhost:5000` (or your configured port).
- The frontend application can be accessed at `http://localhost:3000`.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.



## test DB connection mongoDB
node test-db-connection.js

in command promt to connect
 mongosh "mongodb://localhost:27017/clinic-management"