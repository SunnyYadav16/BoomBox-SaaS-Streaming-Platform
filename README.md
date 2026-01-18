# BoomBox - Music Management System

## Project Overview

BoomBox is a comprehensive music streaming platform with a modern, responsive interface inspired by popular music services. The application offers a secure user authentication system, intuitive music browsing experience, and robust administrative capabilities for content management.

![BoomBox Logo](client/public/spotify.png)

## Key Features

- **Secure Authentication System**: JWT-based authentication with HTTP-only cookies
- **Rich Music Library**: Browse featured songs, trending tracks, and personalized recommendations
- **Real-time Social Features**: See what friends are listening to and chat with other users
- **Administrative Dashboard**: Manage music content, view statistics, and handle user accounts
- **Responsive Design**: Fully responsive interface with dark mode for optimal viewing on any device
- **Media Storage**: Cloudinary integration for secure storage of audio files and artwork
- **Database Management**: PostgreSQL with Prisma ORM for efficient data handling

## Deployed Links
- API - https://final-project-part-2-boombox.onrender.com
- CLIENT - https://boom-box-five.vercel.app/
- DATABASE - postgresql://sunnyyadav:wCqxkwDx0VB3b984pkBf9i3DSmZZXINm@dpg-d02lp9je5dus73buek2g-a.oregon-postgres.render.com/boomboxdb_i6rd

- Admin Credentials
- Email: admin@gmail.com
- Password - admin

### Note:
- Free instance for backend will spin down with inactivity, which can delay requests by 50 seconds or more.
- So if possible, you can connect me on teams or mail, so I can restart the service if required.


## Tech Stack

### Frontend
- React with TypeScript
- Tailwind CSS for styling
- Zustand for state management
- Axios for API communication
- React Router for navigation

### Backend
- Node.js with Express
- PostgreSQL with Prisma ORM
- JWT for authentication
- Cloudinary for media storage

## Project Structure

The project is organized into two main components:

- **Client**: React-based frontend application
- **API**: Express-based backend service

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL database
- AWS S3 bucket or Cloudinary account

### Installation

1. Clone the repository
```bash
git clone https://github.com/NEU-CS5610-2025-ONL-SPRING/final-project-part-2-boombox.git
cd final-project-part-2-boombox
```

2. Set up the backend
```bash
cd api
npm install
# Configure your .env file with database and other credentials
npx prisma generate
npx prisma db push
npm run dev
```

3. Set up the frontend
```bash
cd ../client
npm install
# Configure your .env file with API URL
npm run dev
```

## System Architecture

BoomBox follows a client-server architecture:

```
User → React Frontend → Express API → PostgreSQL/Cloudinary
  ↑                         ↑
  └─────── JWT Auth ────────┘
```

## Detailed Documentation

For more comprehensive information about each component:

- [Frontend Documentation](client/README.md)
- [Backend Documentation](api/README.md)

## Authentication Flows

The application implements secure authentication with JWT tokens stored in HTTP-only cookies:

1. **Registration**: Users provide details to create an account
2. **Login**: Email/password authentication with JWT token generation
3. **Session Management**: HTTP-only cookies with appropriate security settings
4. **Logout**: Server-side cookie clearance and client-state reset

## Known Issues

- On production servers, ensure proper cookie configuration with `sameSite: 'none'` and `secure: true` for cross-origin requests
- When implementing logout functionality, ensure both server-side cookie clearing and client-state resetting occur before navigation

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Credits

Developed as part of the CS5610 Web Development course at Northeastern University.
