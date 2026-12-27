# Hermione | Social Development Events Platform

## Project Name

Hermione

## Description

Hermione is a community-driven social development events platform where users can create, join and manage different social service events in their local areas. Users can explore upcoming events, participate in community activities and contribute to making a positive difference in society.

## Built With

- Next.js
- React
- TypeScript / JavaScript
- Tailwind CSS
- Shadcn UI
- Better Auth
- MongoDB
- Express.js
- JWT
- JOSE

## Key Features

1. **User Authentication:** Users can register and log in using email and password. Google login is also available.
2. **Explore Upcoming Events:** Users can see upcoming social development events with event images, titles, locations, categories and dates.
3. **Create Events:** Logged-in users can create new social service events with event details and future dates.
4. **View Event Details:** Users can view complete information about any event.
5. **Join Events:** Logged-in users can join events and their information is saved in the database.
6. **Joined Events:** Users can see all the events they have joined, sorted by event date.
7. **Manage Events:** Users can view, update and delete their own created events.
8. **Protected Routes:** Private pages are accessible only to logged-in users.
9. **JWT Authentication:** JWT verification is used to secure protected backend APIs.
10. **Responsive Design:** The website works on desktop, tablet and mobile devices.

## Live Website

View Live Website: https://hermione-social.vercel.app

## GitHub Repositories

Client Repository: https://github.com/mostafizurlabs/hermione-client

Server Repository: https://github.com/mostafizurlabs/hermione-server

## Installation & Setup

### Prerequisites

- Node.js
- npm
- MongoDB database
- Google OAuth credentials (for Google login)

### 1. Clone the Repository

git clone https://github.com/mostafizurlabs/hermione-client.git

### 2. Install Dependencies

npm install

### 3. Configure Environment Variables

Create a `.env.local` file in the project root and configure these variables:

- NEXT_PUBLIC_SERVER_URL
- NEXT_PUBLIC_API_URL
- BETTER_AUTH_URL
- NEXT_PUBLIC_BETTER_AUTH_URL
- MONGODB_URI
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_SECRET

Never commit real credentials or secrets to GitHub.

### 4. Run the Development Server

npm run dev

Open http://localhost:3000 in your browser.

### 5. Build for Production

npm run build

npm start

## Application Routes

### Public Routes

- `/` - Home page with featured events and platform information.
- `/upcoming-events` - Browse and search upcoming social development events.
- `/events/[id]` - View individual event details.
- `/login` - User login page.
- `/register` - New user registration page.

### Protected Routes

The following routes require user authentication:

- `/dashboard/create-event` - Create a new social development event.
- `/dashboard/manage-events` - Manage, update and delete your own events.
- `/dashboard/joined-events` - View events you have joined.

