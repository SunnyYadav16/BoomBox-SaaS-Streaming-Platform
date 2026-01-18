# BoomBox Backend—A Secure and Scalable Music Management System

This project is a robust Node.js/Express backend API for a music streaming platform that enables secure user authentication, music content management, and administrative controls. It provides comprehensive endpoints for managing songs, albums, and user interactions while integrating with Cloudinary for media storage and PostgreSQL for data persistence.

The system features role-based access control with dedicated administrative interfaces for content management, user authentication using JWT tokens, and efficient media file handling. It supports core music streaming functionalities including featured playlists, trending songs, and personalized recommendations while maintaining a clean separation of concerns through a modular architecture.

## Repository Structure
```
.
├── src/                          # Source code directory
│   ├── controllers/             # Business logic implementation
│   │   ├── admin.controller.js  # Admin operations handlers
│   │   ├── album.controller.js  # Album management logic
│   │   ├── auth.controller.js   # Authentication handlers
│   │   ├── server.controller.js # Server status endpoints
│   │   ├── song.controller.js   # Song operations handlers
│   │   ├── stat.controller.js   # Statistics endpoints
│   │   └── user.controller.js   # User management logic
│   ├── routes/                 # API route definitions
│   │   ├── admin.route.js      # Admin endpoint routes
│   │   ├── album.route.js      # Album management routes
│   │   ├── auth.route.js       # Authentication routes
│   │   ├── server.route.js     # Server status routes
│   │   ├── song.route.js       # Song management routes
│   │   ├── stat.route.js       # Statistics routes
│   │   └── user.route.js       # User management routes
│   ├── middleware/            # Custom middleware functions
│   │   └── auth.middleware.js # Authentication middleware
│   ├── prisma/               # Database configuration
│   │   └── schema.prisma     # Prisma schema definition
│   ├── lib/                  # Shared utilities
│   │   └── db.js            # Database connection handling
│   └── index.js             # Application entry point
├── package.json             # Project dependencies and scripts
└── package-lock.json        # Locked dependencies
```

## Installation

### Prerequisites
1. Node.js (v14 or higher)
2. PostgreSQL database
3. Cloudinary bucket for media storage

### Steps

1. Clone the repository:
 ```bash
 git clone https://github.com/NEU-CS5610-2025-ONL-SPRING/final-project-part-2-boombox.git
 cd api
 ```

2. Install dependencies:
 ```bash
 npm install
 ```

3. Configure environment variables:
   Create a `.env` file in the root directory with the following variables:
 ```
 NODE_ENV=development / production
 PORT=8000
 DATABASE_URL="postgresql://[user]:[password]@localhost:5432/boombox"
 JWT_SECRET="your-secret-key"
 CLOUDINARY_CLOUD_NAME="your-cloud-name"
 CLOUDINARY_API_KEY="your-api-key"
 CLOUDINARY_API_SECRET="your-api-secret"
 ADMIN_EMAIL=administrator@gmail.com
 YOUTUBE_API_KEY=xxxxxxxxxxxxxxxxxx
 PRODUCTION_URL=https://abcd.com
 ```

4. Set up the database:
 ```bash
 npx prisma generate
 npx prisma db push
 ```

5. Start the development server:
 ```bash
 npm run dev
 ```

The server will start on http://localhost:8000 (or the port specified in your .env file).

Note: Ensure your Cloudinary has appropriate permissions configured for file uploads.


## API Documentation

### Authentication APIs (`/api/auth`)
- `GET /api/auth/me` - Get current authenticated user details
- `POST /api/auth/register` - Register new user
  ```json
  {
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "password": "string"
  }
  ```
- `POST /api/auth/login` - User login
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- `POST /api/auth/logout` - User logout (requires authentication)

### Admin APIs (`/api/admin`)
All endpoints require authentication and admin privileges (All users are admin right now by default, will apply the admin middleware validation in later part)
- `GET /api/admin/check` - Verify admin status
- `POST /api/admin/songs` - Create new song (multipart form data)
  ```json
  {
    "title": "string",
    "artist": "string",
    "duration": "number",
    "albumId": "string (optional)",
    "audioFile": "file",
    "imageFile": "file"
  }
  ```
- `DELETE /api/admin/songs/:id` - Delete song by ID
- `POST /api/admin/albums` - Create new album (multipart form data)
  ```json
  {
    "title": "string",
    "artist": "string",
    "releaseYear": "number",
    "imageFile": "file"
  }
  ```
- `DELETE /api/admin/albums/:id` - Delete album by ID

### Song APIs (`/api/song`)
- `GET /api/song` - Get all songs
- `GET /api/song/featured` - Get featured songs (random selection of 6)
- `GET /api/song/trending` - Get trending songs (random selection of 10)
- `GET /api/song/made-for-you` - Get personalized song recommendations (random selection of 5)

### Album APIs (`/api/album`)
- `GET /api/album` - Get all albums
- `GET /api/album/:albumId` - Get specific album by ID with its songs

### User APIs (`/api/users`)
All endpoints require authentication
- `GET /api/users` - Get all users (requires authentication)
- `GET /api/users/messages/:userId` - Get messages between current user and specified user
  ```json
  {
    "id": "string",
    "senderId": "string",
    "receiverId": "string",
    "content": "string",
    "createdAt": "datetime"
  }
  ```
- `GET /api/users/user-profile` - Get current user's profile data
- `PATCH /api/users/user-profile` - Update user profile data
  ```json
  {
    "firstName": "string",
    "lastName": "string",
    "imageUrl": "string"
  }
  ```
- `DELETE /api/users/user-profile` - Delete current user's account
- `POST /api/users/uploadProfileImage` - Upload user profile image (multipart form data)

### Statistics APIs (`/api/stat`)
- `GET /api/stat` - Get system statistics (requires admin privileges)
  - Returns total counts of artists, songs, albums, and users

### Server APIs (`/api/ping`)
- `GET /api/ping` - Server health check endpoint


### Troubleshooting
1. Authentication Issues
- Error: "Unauthorized"
  - Verify that the JWT token is included in the cookie
  - Check if the token hasn't expired (15-minute expiration)
  - Ensure the `JWT_SECRET` environment variable is correctly set

2. File Upload Issues
- Error: "EntityTooLarge"
  - Ensure file size is within limits (10MB max)
  - Verify Cloudinary bucket permissions
  - Check Cloudinary credentials configuration

3. Database Connection Issues
- Error: "Cannot connect to database"
  - Verify PostgreSQL is running
  - Check `DATABASE_URL` environment variable
  - Ensure database migrations are up to date

## Data Flow
The application follows a RESTful architecture with JWT-based authentication and S3 integration for media storage.

```ascii
Client Request → Express Router → Auth Middleware → Controller → Prisma Client → PostgreSQL
     ↑                                                   ↓
     └───────────────────── Response ──────────────── Cloudinary
```

Key part interactions:
1. All requests pass through CORS and basic Express middleware
2. Auth middleware verifies protected routes
3. Controllers handle business logic and data validation
4. Media files are stored in Cloudinary
5. Structured data is managed in PostgreSQL via Prisma
6. Responses include appropriate HTTP status codes and JSON payloads
7. Error handling middleware catches and formats all errors
8. Database connections are managed with connection pooling


## Changes

1. Updated Database fields.
2. Added email and password to the user table.
Updated constraints in all the prisma schemas.
  3. Updated relation names between tables.
   
