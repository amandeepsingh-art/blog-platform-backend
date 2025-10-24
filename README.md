# Blog CRUD API

A simple RESTful API for managing blog posts built with Express.js and MongoDB.

## Features

- Create, Read, Update, and Delete blog posts
- MongoDB database integration
- Environment variable configuration
- Input validation
- Error handling
- RESTful API design

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing

## Project Structure

```
blog-crud-app/
├── src/
│ ├── config/
│ │ └── db.js # MongoDB connection
│ ├── models/
│ │ └── Post.js # Post schema
│ ├── modules/
│ │ └── post/
│ │ ├── post.controller.js # Post business logic
│ │ ├── post.service.js # Post data operations
│ │ └── post.validator.js # Input validation
│ ├── routes/
│ │ └── postRoutes.js # API routes
│ └── server.js # App entry point
├── .env # Environment variables (not tracked)
├── .gitignore # Git ignore rules
├── package.json # Dependencies and scripts
README.md # Documentation
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd blog-crud-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update the `MONGODB_URI` with your MongoDB connection string

```bash
cp .env.example .env
```

4. Configure your `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/blog-crud-db
```

### Running the Application

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Get All post
```http
GET /api/post
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

### Get Single post
```http
GET /api/post/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "post Title",
    "content": "post content...",
    "author": "Author Name",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Create post
```http
POST /api/blogs
Content-Type: application/json

{
  "title": "My First Blog Post",
  "content": "This is the content of my blog post",
  "author": "John Doe",
   "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "post created successfully",
  "data": {...}
}
```

### Update post
```http
PUT /api/blogs/:id
Content-Type: application/json

{
  "title": "Updated post Title",
  "content": "Updated content"
}
```

**Response:**
```json
{
  "success": true,
  "message": "post updated successfully",
  "data": {...}
}
```

### Delete post
```http
DELETE /api/post/:id
```

**Response:**
```json
{
  "success": true,
  "message": "post deleted successfully",
  "data": {}
}
```

## post Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | String | Yes | Blog post title (max 200 chars) |
| content | String | Yes | Blog post content |
| author | String | Yes | Author name |
| tags | Array[String] | No | Tags for categorization |
| published | Boolean | No | Publication status (default: false) |
| publishedAt | Date | No | Auto-set when published |
| createdAt | Date | Auto | Timestamp of creation |
| updatedAt | Date | Auto | Timestamp of last update |

## Testing with cURL

### Create a  post:
```bash
curl -X POST http://localhost:5000/api/post \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First post",
    "content": "This is my first blog post!",
    "author": "John Doe",
    "tags": ["nodejs", "express"],
    "published": true
  }'
```

### Get all post:
```bash
curl http://localhost:5000/api/post
```

### Get a specific post:
```bash
curl http://localhost:5000/api/post/{post-id}
```

### Update a post:
```bash
curl -X PUT http://localhost:5000/api/post/{post-id} \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title"}'
```

### Delete a post:
```bash
curl -X DELETE http://localhost:5000/api/post/{post-id}
```

## Best Practices Implemented

- Environment variables for configuration
- Proper error handling
- Input validation with Mongoose schemas
- RESTful API design principles
- Separation of concerns (MVC pattern)
- Git ignore for sensitive files
- Consistent response format
- Proper HTTP status codes

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

## Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## Contributing

Feel free to submit issues and enhancement requests!

## License

ISC
