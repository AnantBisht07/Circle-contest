# Circle Community Authentication App

A secure single-page web application that restricts access to Circle.so community members only. Built with React, TypeScript, and Tailwind CSS.

## Features

- ✅ **Dual Authentication Methods**
  - Email-based verification
  - Google OAuth sign-in

- 🔐 **Secure Architecture**
  - Backend API proxy to hide Circle API tokens
  - Client-side session management
  - Protected routes

- 🎨 **Modern UI/UX**
  - Clean, responsive design with Tailwind CSS
  - Loading states and animations
  - Toast notifications for user feedback
  - Mobile-friendly interface

- 🚀 **Member Verification**
  - Real-time Circle.so API integration
  - Automatic membership validation
  - Access control based on community membership

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Routing**: React Router v6
- **Authentication**: Google OAuth, Circle.so Headless Auth API
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Backend**: Express.js (API proxy)

## Project Structure

```
Circle-new-web/
├── api/                          # Backend API server
│   ├── server.ts                # Express server
│   ├── verify-member.ts         # Circle API verification endpoint
│   ├── package.json             # API dependencies
│   └── tsconfig.json            # API TypeScript config
├── src/
│   ├── components/
│   │   ├── AuthPage.tsx         # Landing/authentication page
│   │   ├── Dashboard.tsx        # Protected member dashboard
│   │   ├── LoadingSpinner.tsx   # Loading indicator component
│   │   ├── ProtectedRoute.tsx   # Route wrapper for auth
│   │   └── Toast.tsx            # Notification component
│   ├── context/
│   │   └── AuthContext.tsx      # Authentication state management
│   ├── hooks/
│   │   └── useToast.ts          # Toast notification hook
│   ├── services/
│   │   ├── circleAuth.ts        # Circle API integration
│   │   └── googleAuth.ts        # Google OAuth utilities
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # App entry point
│   ├── index.css                # Global styles
│   └── vite-env.d.ts            # TypeScript definitions
├── .env.example                 # Environment variables template
├── package.json                 # Frontend dependencies
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite configuration
```

## Prerequisites

- Node.js 18+ and npm/yarn
- Circle.so Headless Auth API token
- Google OAuth 2.0 Client ID

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend API dependencies
cd api
npm install
cd ..
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
# Circle.so API Configuration
VITE_CIRCLE_API_URL=https://app.circle.so/api/v1/headless/auth_token
CIRCLE_API_TOKEN=your_circle_headless_auth_token_here

# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id_here

# Backend API URL
VITE_API_URL=http://localhost:3001
```

### 3. Get Circle.so API Token

1. Log in to your Circle.so community dashboard
2. Navigate to **Settings** → **API** → **Headless Auth**
3. Generate or copy your API token
4. Add it to your `.env` file as `CIRCLE_API_TOKEN`

### 4. Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Configure the consent screen
6. Add authorized JavaScript origins:
   - `http://localhost:5173` (for development)
   - Your production domain
7. Add authorized redirect URIs:
   - `http://localhost:5173` (for development)
   - Your production domain
8. Copy the Client ID and add it to your `.env` file as `VITE_GOOGLE_CLIENT_ID`

### 5. Run the Application

You need to run both the backend API server and the frontend development server:

**Terminal 1 - Backend API:**
```bash
cd api
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

## Usage

### Authentication Flow

1. **Landing Page**: Users see two authentication options
   - Email input field
   - Google Sign-In button

2. **Email Authentication**:
   - User enters their email
   - Clicks "Check Access"
   - System verifies membership via Circle API
   - Shows success/error message

3. **Google Authentication**:
   - User clicks "Sign in with Google"
   - Completes Google OAuth flow
   - System extracts email from Google response
   - Verifies membership via Circle API
   - Shows success/error message

4. **Access Control**:
   - ✅ **Authorized**: Redirected to dashboard with access
   - ❌ **Unauthorized**: Error message displayed

### API Endpoints

#### POST `/api/verify-member`

Verifies if a user is a Circle community member.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response (Authorized):**
```json
{
  "authorized": true,
  "message": "Access granted. Welcome to the Circle community!",
  "accessToken": "circle_access_token_here"
}
```

**Response (Unauthorized):**
```json
{
  "authorized": false,
  "message": "You are not authorized. Only Circle community members can access this."
}
```

## Security Considerations

### ✅ Best Practices Implemented

1. **API Token Security**
   - Circle API token stored in environment variables
   - Never exposed to client-side code
   - API calls made through backend proxy

2. **CORS Protection**
   - Configured in backend API server
   - Prevents unauthorized cross-origin requests

3. **Input Validation**
   - Email format validation on both frontend and backend
   - Error handling for malformed requests

4. **Session Management**
   - Uses localStorage for session persistence
   - User can log out to clear session
   - Protected routes check authentication state

### ⚠️ Production Recommendations

1. **HTTPS Only**: Deploy with SSL/TLS certificates
2. **Environment Variables**: Use secure secret management (e.g., AWS Secrets Manager, Vault)
3. **Rate Limiting**: Add rate limiting to API endpoints
4. **Session Expiry**: Implement token expiration and refresh logic
5. **CSP Headers**: Configure Content Security Policy headers
6. **CSRF Protection**: Add CSRF tokens for state-changing operations

## Building for Production

### Frontend

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

### Backend API

```bash
cd api
npm run build
npm start
```

### Environment Variables for Production

Update `VITE_API_URL` to point to your production API server:

```env
VITE_API_URL=https://your-production-api.com
```

## Deployment Options

### Frontend Deployment

- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **AWS S3 + CloudFront**: Upload `dist` folder
- **GitHub Pages**: Use `gh-pages` package

### Backend API Deployment

- **Vercel Serverless Functions**: Convert to serverless functions
- **Heroku**: `git push heroku main`
- **AWS Lambda + API Gateway**: Package as Lambda function
- **Railway/Render**: Connect Git repository

### Full-Stack Deployment (Recommended)

- **Vercel**: Deploy both frontend and API functions together
- **Railway**: Single deployment for both frontend and backend
- **Docker**: Containerize both services

## Troubleshooting

### Common Issues

**1. Google Sign-In not working**
- Verify `VITE_GOOGLE_CLIENT_ID` is set correctly
- Check authorized origins in Google Cloud Console
- Clear browser cache and cookies

**2. Circle API verification fails**
- Confirm `CIRCLE_API_TOKEN` is valid
- Check Circle.so API endpoint URL
- Verify email exists in your Circle community

**3. Backend API connection errors**
- Ensure backend server is running on port 3001
- Check `VITE_API_URL` matches backend URL
- Verify CORS configuration

**4. Build errors**
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist`
- Check TypeScript errors: `npm run lint`

### Debug Mode

Enable detailed logging by adding to your `.env`:

```env
NODE_ENV=development
```

## Testing

### Manual Testing Checklist

- [ ] Email authentication with valid member email
- [ ] Email authentication with non-member email
- [ ] Email authentication with invalid email format
- [ ] Google Sign-In with valid member email
- [ ] Google Sign-In with non-member email
- [ ] Protected route access without authentication
- [ ] Session persistence after page refresh
- [ ] Logout functionality
- [ ] Toast notifications display correctly
- [ ] Loading states work properly
- [ ] Responsive design on mobile devices

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions:
- Open an issue on GitHub
- Contact Circle.so support for API-related questions
- Check Circle.so API documentation: https://api.circle.so/

## Roadmap

Future enhancements:
- [ ] Add email verification flow
- [ ] Implement refresh token logic
- [ ] Add user profile management
- [ ] Integrate more Circle.so API features
- [ ] Add automated tests (Jest, React Testing Library)
- [ ] Implement SSO with other providers (GitHub, LinkedIn)
- [ ] Add admin dashboard for member management
- [ ] Enable multi-community support

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
