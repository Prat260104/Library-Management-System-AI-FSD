# Library Management System Backend API

A RESTful API for managing library book records built with Node.js, Express.js, and MongoDB. This system enables library administrators to perform CRUD operations on book records with search capabilities, proper validation, and error handling.

## Features

- Complete CRUD operations for book management
- Search books by title or author
- MongoDB database with Mongoose ODM
- Input validation and error handling
- RESTful API design
- CORS enabled for cross-origin requests

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Environment**: dotenv for configuration

## Book Schema

Each book record contains the following fields:

| Field | Type | Required | Unique | Default | Description |
|-------|------|----------|--------|---------|-------------|
| _id | ObjectId | Auto | Yes | Auto-generated | Unique book identifier |
| title | String | Yes | Yes | - | Book title |
| author | String | Yes | No | - | Author name |
| isbn | String | Yes | Yes | - | International Standard Book Number |
| genre | String | Yes | No | - | Book genre/category type |
| category | String | No | No | - | Additional categorization |
| publisher | String | Yes | No | - | Publisher name |
| publicationYear | Number | Yes | No | - | Year of publication |
| pages | Number | Yes | No | - | Number of pages (min: 1) |
| availableCopies | Number | No | No | 1 | Available copies (min: 0) |
| shelfLocation | String | No | No | - | Physical shelf location |
| circulationReference | String | No | No | 'Circulating' | Circulation status reference |
| status | String | No | No | 'Available' | Book status: 'Available' or 'Checked Out' |
| createdAt | Date | Auto | No | Auto | Record creation timestamp |
| updatedAt | Date | Auto | No | Auto | Record update timestamp |

## API Endpoints

### Health Check
```
GET /
```
Returns API status

**Response (200)**:
```json
{
  "success": true,
  "message": "Library Management API is running"
}
```

### Create Book
```
POST /books
```

**Request Body**:
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "genre": "Fiction",
  "category": "Classic Literature",
  "publisher": "Scribner",
  "publicationYear": 1925,
  "pages": 180,
  "availableCopies": 5,
  "shelfLocation": "A-101"
}
```

**Response (201)**:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "genre": "Fiction",
  "category": "Classic Literature",
  "publisher": "Scribner",
  "publicationYear": 1925,
  "pages": 180,
  "availableCopies": 5,
  "shelfLocation": "A-101",
  "circulationReference": "Circulating",
  "status": "Available",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### Get All Books
```
GET /books
```

**Response (200)**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5",
    "genre": "Fiction",
    "publisher": "Scribner",
    "publicationYear": 1925,
    "pages": 180,
    "availableCopies": 5,
    "status": "Available",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

### Get Book by ID
```
GET /books/:id
```

**Response (200)**:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "978-0-7432-7356-5",
  "genre": "Fiction",
  "publisher": "Scribner",
  "publicationYear": 1925,
  "pages": 180,
  "status": "Available"
}
```

**Response (404)**:
```json
{
  "message": "Book not found"
}
```

### Update Book
```
PUT /books/:id
```

**Request Body**:
```json
{
  "availableCopies": 3,
  "status": "Available"
}
```

**Response (200)**:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "availableCopies": 3,
  "status": "Available",
  "updatedAt": "2024-01-16T14:20:00.000Z"
}
```

### Delete Book
```
DELETE /books/:id
```

**Response (200)**:
```json
{
  "message": "Book deleted successfully"
}
```

### Search Books
```
GET /books/search?title=gatsby
GET /books/search?author=fitzgerald
GET /books/search?title=great&author=scott
```

**Response (200)**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5",
    "genre": "Fiction",
    "status": "Available"
  }
]
```

## Error Responses

### Validation Error (400)
```json
{
  "message": "Book validation failed",
  "errors": {
    "title": "Book title is required",
    "isbn": "ISBN is required"
  }
}
```

### Duplicate Error (400)
```json
{
  "message": "E11000 duplicate key error: isbn already exists"
}
```

### Not Found (404)
```json
{
  "message": "Book not found"
}
```

### Server Error (500)
```json
{
  "message": "Internal server error"
}
```

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git

### Local Development Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd library-management-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/library_management
```

For MongoDB Atlas:
```env
PORT=5001
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/library_management?retryWrites=true&w=majority
```

4. **Start the development server**
```bash
npm run dev
```

The API will be available at `http://localhost:5001`

5. **Start the production server**
```bash
npm start
```

## MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user with username and password
4. Whitelist your IP address (or use 0.0.0.0/0 for all IPs)
5. Get your connection string from "Connect" → "Connect your application"
6. Replace `<username>`, `<password>`, and database name in the connection string
7. Add the connection string to your `.env` file

## Deployment to Render

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Deploy on Render**
   - Go to [Render](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure the service:
     - **Name**: library-management-api
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
   - Add environment variables:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `PORT`: 5001 (or leave default)
   - Click "Create Web Service"

3. **Access your deployed API**
   - Your API will be available at: `https://your-app-name.onrender.com`

## Testing with Postman

### Import Collection

Create a new Postman collection with the following requests:

1. **Health Check**
   - Method: GET
   - URL: `{{base_url}}/`

2. **Create Book**
   - Method: POST
   - URL: `{{base_url}}/books`
   - Body (JSON):
   ```json
   {
     "title": "To Kill a Mockingbird",
     "author": "Harper Lee",
     "isbn": "978-0-06-112008-4",
     "genre": "Fiction",
     "publisher": "J.B. Lippincott & Co.",
     "publicationYear": 1960,
     "pages": 324
   }
   ```

3. **Get All Books**
   - Method: GET
   - URL: `{{base_url}}/books`

4. **Get Book by ID**
   - Method: GET
   - URL: `{{base_url}}/books/{{book_id}}`

5. **Update Book**
   - Method: PUT
   - URL: `{{base_url}}/books/{{book_id}}`
   - Body (JSON):
   ```json
   {
     "availableCopies": 10,
     "status": "Available"
   }
   ```

6. **Delete Book**
   - Method: DELETE
   - URL: `{{base_url}}/books/{{book_id}}`

7. **Search by Title**
   - Method: GET
   - URL: `{{base_url}}/books/search?title=mockingbird`

8. **Search by Author**
   - Method: GET
   - URL: `{{base_url}}/books/search?author=harper`

### Environment Variables in Postman

Create two environments:

**Local Environment**:
- `base_url`: `http://localhost:5001`

**Production Environment**:
- `base_url`: `https://your-app-name.onrender.com`

## Sample Test Data

```json
[
  {
    "title": "1984",
    "author": "George Orwell",
    "isbn": "978-0-452-28423-4",
    "genre": "Dystopian Fiction",
    "publisher": "Secker & Warburg",
    "publicationYear": 1949,
    "pages": 328,
    "availableCopies": 8,
    "shelfLocation": "B-205"
  },
  {
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "isbn": "978-0-14-143951-8",
    "genre": "Romance",
    "publisher": "T. Egerton",
    "publicationYear": 1813,
    "pages": 432,
    "availableCopies": 6,
    "shelfLocation": "C-112"
  },
  {
    "title": "The Catcher in the Rye",
    "author": "J.D. Salinger",
    "isbn": "978-0-316-76948-0",
    "genre": "Fiction",
    "publisher": "Little, Brown and Company",
    "publicationYear": 1951,
    "pages": 277,
    "availableCopies": 4,
    "shelfLocation": "A-308"
  }
]
```

## Project Structure

```
library-management-api/
├── config/
│   └── db.js                    # MongoDB connection
├── controllers/
│   └── bookController.js        # Book CRUD operations
├── models/
│   └── bookModel.js             # Mongoose book schema
├── routes/
│   └── bookRoutes.js            # API route definitions
├── middleware/
│   └── errorMiddleware.js       # Error handling
├── .env                         # Environment variables (not in git)
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
├── server.js                    # Application entry point
├── package.json                 # Dependencies
└── README.md                    # Documentation
```

## HTTP Status Codes

- **200 OK**: Successful GET, PUT, DELETE operations
- **201 Created**: Successful POST operation
- **400 Bad Request**: Invalid data or validation errors
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server or database errors

## License

ISC

## Author

Your Name

## Support

For issues and questions, please open an issue in the GitHub repository.
