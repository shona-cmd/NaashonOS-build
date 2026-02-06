# Public Service Registration Web App

A web-based public service registration system with 7 screens, built for deployment on Vercel.

## Features

- **7-Screen Registration Flow:**
  1. Welcome - Introduction screen
  2. Onboarding - How it works guide
  3. Login - User authentication
  4. Form Data - Personal information (Name, NIK, Phone)
  5. PIN Creation - Secure PIN setup
  6. Progress - Data synchronization (0-100% over 120 minutes)
  7. Success - Registration confirmation

- **PostgreSQL Database Schema** - Complete schema for storing user registrations
- **Responsive Design** - Works on desktop and mobile devices
- **Form Validation** - Client-side validation for all inputs
- **Progress Simulation** - Realistic 120-minute synchronization process

## Tech Stack

- HTML5
- CSS3 (Modern responsive design)
- JavaScript (ES6+)
- PostgreSQL (Database schema)

## Database Setup

1. Create a PostgreSQL database
2. Run the `schema.sql` file to create tables and initial data
3. Configure your backend API to connect to this database

## Deployment

This app is configured for Vercel deployment:

1. Push this code to a Git repository
2. Connect the repository to Vercel
3. Deploy automatically

The `vercel.json` configuration ensures proper static hosting.

## File Structure

```
public-service-web/
├── index.html          # Main HTML structure
├── styles.css          # Responsive styling
├── app.js             # JavaScript logic
├── vercel.json        # Vercel deployment config
├── schema.sql         # PostgreSQL database schema
└── README.md          # This file
```

## Usage

1. Open `index.html` in a web browser
2. Follow the registration flow through all 7 screens
3. The progress screen simulates a 120-minute synchronization process
4. Complete registration and view success screen

## Backend Integration

For production use, integrate with a backend API that:
- Handles user authentication
- Stores registration data in PostgreSQL
- Processes the 120-minute synchronization
- Sends confirmation notifications

## Security Notes

- Passwords and PINs should be hashed before storage
- Implement proper authentication and authorization
- Use HTTPS in production
- Validate all inputs on both client and server side

## License

This project is open source and available under the MIT License.
