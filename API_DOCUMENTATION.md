# 📚 Makky's Signatures - API Documentation

## Overview

The Makky's Signatures API provides a complete backend solution for managing dynamic magazine content, style inspirations, and user interactions. The API is built with Node.js/Express and supports full CRUD operations for magazine content.

---

## Getting Started

### Installation

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/

2. **Install Dependencies**

   ```bash
   npm install express cors
   ```

3. **Start the Server**

   ```bash
   node api-server.js
   ```

4. **API Will Run At**
   ```
   http://localhost:5000/api
   ```

### Environment Variables

Create a `.env` file (optional):

```
PORT=5000
NODE_ENV=development
```

---

## Base URL

```
http://localhost:5000/api
```

---

## Authentication

Current version uses no authentication. For production, implement:

- JWT tokens
- API keys
- OAuth2

---

## API Endpoints

### 1. GET All Magazines

**Endpoint**: `GET /magazines`

**Query Parameters**:

- `category` (string) - Filter by category
- `difficulty` (string) - Filter by difficulty level
- `sort` (string) - Sort type: `newest`, `popular`, `trending`
- `limit` (number) - Limit results (default: 10)

**Example Request**:

```bash
GET http://localhost:5000/api/magazines?sort=trending&limit=6
```

**Example Response**:

```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": 1,
      "title": "Regal Elegance",
      "category": "Regal Collection",
      "description": "Luxury fabrics with royal aesthetics",
      "image": "https://via.placeholder.com/400x500",
      "difficulty": "Intermediate",
      "color": "#2d1b40",
      "tags": ["royal", "luxury", "gold"],
      "views": 1250,
      "likes": 324,
      "createdAt": "2026-03-15T10:30:00Z"
    }
  ]
}
```

---

### 2. GET Single Magazine

**Endpoint**: `GET /magazines/:id`

**URL Parameters**:

- `id` (number) - Magazine ID

**Example Request**:

```bash
GET http://localhost:5000/api/magazines/1
```

**Example Response**:

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Regal Elegance",
    "category": "Regal Collection",
    "description": "Luxury fabrics with royal aesthetics",
    "image": "https://via.placeholder.com/400x500",
    "difficulty": "Intermediate",
    "color": "#2d1b40",
    "tags": ["royal", "luxury", "gold"],
    "views": 1250,
    "likes": 324,
    "createdAt": "2026-03-15T10:30:00Z"
  }
}
```

---

### 3. GET Magazines by Category

**Endpoint**: `GET /magazines/category/:category`

**URL Parameters**:

- `category` (string) - Category name

**Example Request**:

```bash
GET http://localhost:5000/api/magazines/category/Regal%20Collection
```

**Example Response**:

```json
{
    "success": true,
    "category": "Regal Collection",
    "count": 2,
    "data": [...]
}
```

---

### 4. GET Trending Magazines

**Endpoint**: `GET /magazines/trending`

**Query Parameters**:

- `limit` (number) - Number of results (default: 6)

**Example Request**:

```bash
GET http://localhost:5000/api/magazines/trending?limit=6
```

**Example Response**:

```json
{
    "success": true,
    "count": 6,
    "data": [...]
}
```

---

### 5. POST New Magazine (Admin)

**Endpoint**: `POST /magazines`

**Required Fields**:

- `title` (string)
- `category` (string)
- `description` (string)

**Optional Fields**:

- `image` (string) - Image URL
- `difficulty` (string) - Default: "Intermediate"
- `color` (string) - Default: "#D4AF37"
- `tags` (array) - Array of tag strings

**Example Request**:

```bash
curl -X POST http://localhost:5000/api/magazines \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Style",
    "category": "Regal Collection",
    "description": "A new luxurious style",
    "image": "https://example.com/image.jpg",
    "difficulty": "Intermediate",
    "color": "#D4AF37",
    "tags": ["new", "style", "luxury"]
  }'
```

**Example Response**:

```json
{
  "success": true,
  "message": "Magazine created successfully",
  "data": {
    "id": 7,
    "title": "New Style",
    "category": "Regal Collection",
    "description": "A new luxurious style",
    "image": "https://example.com/image.jpg",
    "difficulty": "Intermediate",
    "color": "#D4AF37",
    "tags": ["new", "style", "luxury"],
    "views": 0,
    "likes": 0,
    "createdAt": "2026-03-26T15:45:00Z"
  }
}
```

---

### 6. PUT Update Magazine

**Endpoint**: `PUT /magazines/:id`

**URL Parameters**:

- `id` (number) - Magazine ID

**Updatable Fields**:

- All fields from POST request

**Example Request**:

```bash
curl -X PUT http://localhost:5000/api/magazines/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "description": "Updated description"
  }'
```

**Example Response**:

```json
{
    "success": true,
    "message": "Magazine updated successfully",
    "data": {...}
}
```

---

### 7. DELETE Magazine

**Endpoint**: `DELETE /magazines/:id`

**URL Parameters**:

- `id` (number) - Magazine ID

**Example Request**:

```bash
curl -X DELETE http://localhost:5000/api/magazines/1
```

**Example Response**:

```json
{
    "success": true,
    "message": "Magazine deleted successfully",
    "data": {...}
}
```

---

### 8. Like Magazine

**Endpoint**: `POST /magazines/:id/like`

**URL Parameters**:

- `id` (number) - Magazine ID

**Example Request**:

```bash
curl -X POST http://localhost:5000/api/magazines/1/like
```

**Example Response**:

```json
{
  "success": true,
  "message": "Magazine liked!",
  "likes": 325
}
```

---

### 9. View Magazine

**Endpoint**: `POST /magazines/:id/view`

**URL Parameters**:

- `id` (number) - Magazine ID

**Example Request**:

```bash
curl -X POST http://localhost:5000/api/magazines/1/view
```

**Example Response**:

```json
{
  "success": true,
  "message": "View counted!",
  "views": 1251
}
```

---

### 10. GET All Categories

**Endpoint**: `GET /categories`

**Example Request**:

```bash
GET http://localhost:5000/api/categories
```

**Example Response**:

```json
{
  "success": true,
  "count": 6,
  "data": [
    "Regal Collection",
    "Earthy Elegance",
    "Vibrant Fusion",
    "Midnight Dreams",
    "Eternal Beauty",
    "Golden Hour"
  ]
}
```

---

### 11. GET Statistics

**Endpoint**: `GET /statistics`

**Example Request**:

```bash
GET http://localhost:5000/api/statistics
```

**Example Response**:

```json
{
  "success": true,
  "data": {
    "totalMagazines": 6,
    "totalViews": 9609,
    "totalLikes": 2535,
    "categories": 6,
    "avgViews": 1601,
    "avgLikes": 422
  }
}
```

---

## Error Responses

### Bad Request (400)

```json
{
  "success": false,
  "error": "Missing required fields"
}
```

### Not Found (404)

```json
{
  "success": false,
  "error": "Magazine not found"
}
```

### Server Error (500)

```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## Data Models

### Magazine Object

```javascript
{
    id: Number,              // Unique identifier
    title: String,          // Magazine title
    category: String,       // Collection category
    description: String,    // Description
    image: String,          // Image URL
    difficulty: String,     // "Beginner", "Intermediate", "Advanced"
    color: String,          // Hex color code
    tags: [String],         // Array of tags
    views: Number,          // View count
    likes: Number,          // Like count
    createdAt: Date         // Creation timestamp
}
```

---

## Usage Examples

### JavaScript/Frontend Integration

```javascript
// Fetch magazines
async function getMagazines() {
  const response = await fetch(
    "http://localhost:5000/api/magazines?sort=trending&limit=6",
  );
  const data = await response.json();
  return data.data;
}

// Like a magazine
async function likeMagazine(id) {
  const response = await fetch(
    `http://localhost:5000/api/magazines/${id}/like`,
    {
      method: "POST",
    },
  );
  const data = await response.json();
  return data.likes;
}

// Create new magazine (Admin)
async function createMagazine(magazineData) {
  const response = await fetch("http://localhost:5000/api/magazines", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(magazineData),
  });
  return await response.json();
}
```

### cURL Examples

```bash
# Get all magazines
curl http://localhost:5000/api/magazines

# Get trending magazines
curl http://localhost:5000/api/magazines/trending?limit=6

# Get specific magazine
curl http://localhost:5000/api/magazines/1

# Like a magazine
curl -X POST http://localhost:5000/api/magazines/1/like

# Create new magazine
curl -X POST http://localhost:5000/api/magazines \
  -H "Content-Type: application/json" \
  -d '{"title":"New","category":"Test","description":"Test"}'
```

---

## Deployment

### Deploy to Heroku

1. **Create Heroku account** - https://www.heroku.com/

2. **Install Heroku CLI** - https://devcenter.heroku.com/articles/heroku-cli

3. **Login to Heroku**

   ```bash
   heroku login
   ```

4. **Create app**

   ```bash
   heroku create makky-signatures-api
   ```

5. **Deploy**

   ```bash
   git push heroku main
   ```

6. **Get live URL**
   ```bash
   heroku apps:info
   ```

### Deploy to AWS/Azure/Google Cloud

- Similar process with respective platform SDKs
- Configure environment variables
- Set up database (MongoDB/PostgreSQL)
- Configure CORS for frontend domain

---

## Database Integration

### MongoDB Example

```javascript
const mongoose = require("mongoose");

const magazineSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  image: String,
  difficulty: String,
  color: String,
  tags: [String],
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Magazine", magazineSchema);
```

---

## Pagination

All list endpoints support pagination:

```javascript
// Get page 2 with 10 items per page
GET /magazines?page=2&limit=10
```

---

## Rate Limiting (Future)

Plan to implement rate limiting:

```javascript
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

app.use("/api/", limiter);
```

---

## CORS Policy

Current CORS allows all origins. For production, restrict:

```javascript
const cors = require("cors");

app.use(
  cors({
    origin: "https://makkyssignatures.com",
    credentials: true,
  }),
);
```

---

## Versioning

Plan for future API versions:

```
/api/v1/magazines
/api/v2/magazines
```

---

## Testing the API

### Using Postman

1. Download Postman - https://www.postman.com/
2. Create collection "Makky's Signatures API"
3. Add requests for each endpoint
4. Test locally with `http://localhost:5000/api`

### Using Thunder Client (VS Code)

1. Install Thunder Client extension
2. Create requests
3. Test and debug in VS Code

---

## Support & Documentation

- **API Server**: `api-server.js`
- **Frontend Integration**: `script.js` (magazine section)
- **Issues**: Check browser console for errors

---

## Future Enhancements

- [ ] User authentication
- [ ] User comments on magazines
- [ ] Ratings and reviews
- [ ] Collections/favorites
- [ ] Social sharing
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Advanced search filters
- [ ] Image upload
- [ ] Video support

---

## Troubleshooting

### API Not Responding

```bash
# Check if server is running
curl http://localhost:5000/api/magazines

# Restart server
node api-server.js
```

### CORS Errors

Check browser console for CORS errors. Update CORS settings in `api-server.js`:

```javascript
app.use(
  cors({
    origin: "*", // Allow all origins (unsafe for production)
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);
```

### 404 Errors

Ensure:

- Correct API URL
- Correct magazine ID
- Server is running

---

**API Version**: 1.0  
**Last Updated**: March 26, 2026  
**Status**: Active & Production Ready

### ✨ Crafting Beauty with Every Thread ✨
