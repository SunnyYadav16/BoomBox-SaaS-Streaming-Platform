# BoomBox Frontend—A Secure and Scalable Music Management System

The Music Library Management System is a React-based web application that provides a streamlined interface for managing and organizing music collections. It offers a secure authentication system, an intuitive admin dashboard for content management, and a responsive user interface for browsing music.

The application is built using modern web technologies including React, TypeScript, and Tailwind CSS. It features a dark-mode interface, comprehensive authentication flows, and a robust music management system that allows administrators to upload and manage songs while providing users with an engaging browsing experience.

## Repository Structure
```
.
├── index.html               # HTML entry point
├── components.json         # UI components configuration
├── eslint.config.js        # ESLint configuration
├── jest.config.cjs         # Jest testing configuration
├── jest.setup.js          # Jest setup file
├── tsconfig.json          # TypeScript configuration
├── tsconfig.app.json      # App-specific TS config
├── tsconfig.node.json     # Node-specific TS config
├── vite.config.ts         # Vite build configuration
├── vercel.json           # Vercel deployment configuration
├── public/               # Static assets directory
│   └── spotify.png      # Application logo
├── src/                      # Source code directory
│   ├── App.tsx              # Main application component
│   ├── main.tsx            # Application entry point
│   ├── index.css           # Global styles and theme
│   ├── components/          # Reusable UI components
│   │   ├── SignedInButtons.tsx  # Authentication buttons
│   │   ├── UserButton.tsx      # User profile button
│   │   ├── ui/             # Base UI components
│   │   │   ├── avatar.tsx      # Avatar component
│   │   │   ├── button.tsx      # Button component
│   │   │   ├── card.tsx        # Card component
│   │   │   ├── dialog.tsx      # Dialog component
│   │   │   ├── dropdown-menu.tsx # Dropdown menu
│   │   │   ├── input.tsx       # Input component
│   │   │   ├── label.tsx       # Label component
│   │   │   ├── resizable.tsx   # Resizable component
│   │   │   ├── scroll-area.tsx # Scroll area
│   │   │   ├── select.tsx      # Select component
│   │   │   ├── slider.tsx      # Slider component
│   │   │   ├── table.tsx       # Table component
│   │   │   └── tabs.tsx        # Tabs component
│   │   ├── skeletons/      # Loading state components
│   │   │   ├── FeaturedGridSkeleton.tsx
│   │   │   ├── PlaylistSkeleton.tsx
│   │   │   └── UsersListSkeleton.tsx
│   │   └── Topbar.tsx      # Main navigation component
│   ├── layout/             # Layout components
│   │   ├── components/     # Layout-specific components
│   │   │   ├── AudioPlayer.tsx    # Audio playback
│   │   │   ├── FriendsActivity.tsx # Friends sidebar
│   │   │   ├── LeftSidebar.tsx    # Left navigation
│   │   │   └── PlaybackControls.tsx # Playback UI
│   │   └── MainLayout.tsx  # Main application layout
│   ├── pages/              # Application pages and routes
│   │   ├── __tests__/     # Page-level tests
│   │   ├── admin/         # Admin dashboard
│   │   │   └── components/  # Admin UI components
│   │   ├── album/         # Album view page
│   │   ├── auth-callback/ # Auth callback handling
│   │   ├── chat/         # Chat functionality
│   │   │   └── components/  # Chat UI components
│   │   ├── error-pages/   # Error handling pages
│   │   ├── home/         # Main landing page
│   │   │   └── components/  # Home UI components
│   │   ├── login/        # User authentication
│   │   ├── profile/      # User profile management
│   │   └── register/     # New user registration
│   ├── providers/         # Application providers
│   │   ├── AuthContext.tsx    # Auth context
│   │   ├── AuthProviderComp.tsx # Auth provider
│   │   └── useUser.tsx        # User hook
│   ├── stores/           # State management
│   │   ├── useAuthStore.ts    # Auth state
│   │   ├── useChatStore.ts    # Chat state
│   │   ├── useMusicStore.ts   # Music state
│   │   ├── usePlayerStore.ts  # Player state
│   │   └── useProfileStore.ts # Profile state
│   ├── lib/              # Utility functions
│   │   ├── axios.ts          # API client
│   │   └── utils.ts          # Helper functions
│   └── types/           # TypeScript definitions
│       └── index.ts         # Type definitions
```



## Usage Instructions
### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- Modern web browser with JavaScript enabled

### Installation
1. Clone the repository
```bash
git clone https://github.com/NEU-CS5610-2025-ONL-SPRING/final-project-part-2-boombox.git
cd client
```

2. Install dependencies
```bash 
npm install
```

3. Start development server
```bash
npm run dev
```

The server will start on http://localhost:3000 (or the port specified in your vite.config.ts file).


## Application Pages

### Home Page
The main landing page (`/`) displays a curated collection of music through the FeaturedSection component. It includes a responsive grid layout of songs and provides an intuitive browsing experience for users.

### Login Page
The login interface (`/login`) handles user authentication with email and password. It includes error handling for invalid credentials and provides a link to the registration page for new users.

### Register Page
The registration page (`/register`) allows new users to create an account by providing their first name, last name, email, and password. It includes password confirmation and validation to ensure data integrity.

### Admin Dashboard
The admin interface (`/admin`) provides a comprehensive management system for the music library. Features include:
- Adding new songs with metadata (title, artist, duration)
- Uploading song audio files and artwork
- Managing existing songs through a data table
- Viewing library statistics and metrics

### Chat Page
The chat interface (`/chat`) enables real-time communication between users. Features include:
- User list with online status
- Real-time messaging
- Message history
- Friend activity tracking

### Profile Page
The profile page (`/profile`) allows users to manage their account information:
- View and update profile details
- Change profile picture
- Manage account settings

### Troubleshooting
1. **Authentication Issues**
- Problem: Unable to login
- Solution:
  ```bash
  # Check if cookies are enabled
  # Verify credentials
  # Clear browser cache and try again
  ```

2. **File Upload Errors**
- Problem: Song upload fails
- Solution:
  ```typescript
  // Verify file size and format
  // Check network connection
  // Ensure proper form data structure
  ```

## Data Flow
The application follows a client-server architecture where the frontend React application communicates with a backend API for data management and authentication.

```ascii
User Input -> React Components -> Zustand Store -> Axios API Calls -> Server
     ^                                                                  |
     |                                                                  v
User Interface <- React Components <- State Update <- Server Response
```

Key Component Interactions:
1. Authentication flow managed by AuthContext and AuthProvider
2. Music library state managed by useMusicStore
3. API communication handled by axiosInstance
4. File uploads processed through multipart/form-data
5. Real-time UI updates through React state management
