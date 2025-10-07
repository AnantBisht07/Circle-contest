# Project Structure

Complete file structure and organization of the Circle Community Authentication App.

```
Circle-new-web/
│
├── 📁 api/                                    # Backend API Server
│   ├── package.json                          # API dependencies
│   ├── tsconfig.json                         # API TypeScript config
│   ├── server.ts                             # Express server entry point
│   └── verify-member.ts                      # Circle.so membership verification endpoint
│
├── 📁 src/                                    # Frontend Source Code
│   │
│   ├── 📁 components/                         # React Components
│   │   ├── AuthPage.tsx                      # Landing/authentication page
│   │   ├── Dashboard.tsx                     # Protected member dashboard
│   │   ├── LoadingSpinner.tsx                # Loading indicator component
│   │   ├── ProtectedRoute.tsx                # Route protection wrapper
│   │   └── Toast.tsx                         # Toast notification component
│   │
│   ├── 📁 context/                            # React Context
│   │   └── AuthContext.tsx                   # Authentication state management
│   │
│   ├── 📁 hooks/                              # Custom React Hooks
│   │   └── useToast.ts                       # Toast notification hook
│   │
│   ├── 📁 services/                           # API Services
│   │   ├── circleAuth.ts                     # Circle.so API integration
│   │   └── googleAuth.ts                     # Google OAuth utilities
│   │
│   ├── App.tsx                               # Main application component
│   ├── main.tsx                              # Application entry point
│   ├── index.css                             # Global styles & Tailwind
│   └── vite-env.d.ts                         # TypeScript environment definitions
│
├── 📁 public/                                 # Public Assets (optional)
│   └── (static assets like images, icons)
│
├── 📄 Configuration Files
├── .env.example                              # Environment variables template
├── .env.local.example                        # Detailed env template
├── .gitignore                                # Git ignore rules
├── package.json                              # Frontend dependencies & scripts
├── tsconfig.json                             # TypeScript configuration
├── tsconfig.node.json                        # Node TypeScript config
├── vite.config.ts                            # Vite build configuration
├── tailwind.config.js                        # Tailwind CSS configuration
├── postcss.config.js                         # PostCSS configuration
├── index.html                                # HTML entry point
│
└── 📄 Documentation
    ├── README.md                             # Main documentation
    ├── SETUP_GUIDE.md                        # Quick setup instructions
    ├── DEPLOYMENT.md                         # Deployment guide
    └── PROJECT_STRUCTURE.md                  # This file
```

---

## Directory Details

### `/api` - Backend API Server

The backend API acts as a secure proxy to the Circle.so API, protecting your API token.

**Key Files:**
- `server.ts`: Express server setup with CORS and routing
- `verify-member.ts`: Handles Circle.so membership verification
- `package.json`: Backend dependencies (Express, Axios, etc.)

**Responsibilities:**
- Securely store and use Circle API token
- Verify user membership with Circle.so
- Handle API errors and responses
- Provide CORS-enabled endpoints

---

### `/src/components` - React Components

Reusable UI components that make up the application.

#### **AuthPage.tsx**
- Landing page with authentication options
- Email input form
- Google Sign-In button
- Loading and error states
- Toast notifications

#### **Dashboard.tsx**
- Protected member-only dashboard
- Welcome message with user email
- Community feature cards
- Logout functionality

#### **LoadingSpinner.tsx**
- Customizable loading indicator
- Size variants (sm, md, lg)
- Used during API calls

#### **ProtectedRoute.tsx**
- Route wrapper for authentication
- Redirects unauthenticated users
- Protects dashboard and other member content

#### **Toast.tsx**
- Notification system
- Types: success, error, info, warning
- Auto-dismiss functionality
- Animated entrance/exit

---

### `/src/context` - State Management

Global state management using React Context API.

#### **AuthContext.tsx**
- User authentication state
- Login/logout functions
- Session persistence with localStorage
- Authentication status checks

**Exported:**
- `AuthProvider`: Wrap app to provide auth context
- `useAuth()`: Hook to access auth state and functions

---

### `/src/hooks` - Custom Hooks

Reusable React hooks for common functionality.

#### **useToast.ts**
- Manage toast notifications
- Add/remove toasts
- Auto-incrementing toast IDs
- Toast state management

---

### `/src/services` - API Integration

Service layer for external API communication.

#### **circleAuth.ts**
- Verify Circle.so membership
- Call backend API endpoint
- Handle API responses and errors
- Type-safe API responses

#### **googleAuth.ts**
- Decode Google JWT tokens
- Extract user email from Google response
- Handle Google OAuth credentials

---

### Configuration Files

#### **package.json**
Frontend dependencies and npm scripts:
```json
{
  "dev": "vite",                    // Start dev server
  "dev:api": "cd api && npm run dev",   // Start API server
  "build": "tsc && vite build",         // Build for production
  "install:all": "...",                 // Install all dependencies
  "start:all": "..."                    // Run both servers
}
```

#### **tsconfig.json**
TypeScript compiler configuration for the frontend.

#### **vite.config.ts**
Vite build tool configuration:
- React plugin
- API proxy to localhost:3001
- Build optimizations

#### **tailwind.config.js**
Tailwind CSS configuration:
- Custom color palette
- Content paths
- Theme extensions

#### **.env.example**
Template for environment variables:
- `CIRCLE_API_TOKEN`
- `VITE_GOOGLE_CLIENT_ID`
- `VITE_API_URL`

---

## Component Hierarchy

```
App (GoogleOAuthProvider)
└── AuthProvider
    └── Router
        ├── Route: "/" → RootRedirect
        │   └── Conditional:
        │       ├── Authenticated → Navigate to /dashboard
        │       └── Not Authenticated → AuthPage
        │           ├── Toast (multiple)
        │           ├── Form (email input)
        │           ├── GoogleLogin button
        │           └── LoadingSpinner
        │
        └── Route: "/dashboard" → ProtectedRoute
            └── Dashboard
                ├── Header (with logout)
                └── Content Cards
```

---

## Data Flow

### Authentication Flow

```
User Input (Email/Google)
    ↓
AuthPage Component
    ↓
Service Layer (circleAuth.ts / googleAuth.ts)
    ↓
Backend API (/api/verify-member)
    ↓
Circle.so API
    ↓
Backend Response
    ↓
AuthContext.login()
    ↓
localStorage (session persistence)
    ↓
Navigate to Dashboard
```

### Protected Route Flow

```
User navigates to /dashboard
    ↓
ProtectedRoute component
    ↓
useAuth() - check isAuthenticated
    ↓
├── Authenticated: Render Dashboard
└── Not Authenticated: Navigate to "/"
```

---

## State Management

### Global State (AuthContext)

```typescript
{
  user: {
    email: string,
    accessToken?: string
  } | null,
  isAuthenticated: boolean,
  login: (email, accessToken?) => void,
  logout: () => void
}
```

### Local Component State

**AuthPage:**
- `email`: string (form input)
- `isLoading`: boolean (API call status)
- `toasts`: ToastState[] (notifications)

**Toast System:**
- `id`: number (unique identifier)
- `message`: string (notification text)
- `type`: 'success' | 'error' | 'info' | 'warning'

---

## API Endpoints

### Backend API

**POST `/api/verify-member`**

Request:
```json
{
  "email": "user@example.com"
}
```

Response (Success):
```json
{
  "authorized": true,
  "message": "Access granted...",
  "accessToken": "token_here"
}
```

Response (Failure):
```json
{
  "authorized": false,
  "message": "You are not authorized..."
}
```

---

## Styling Architecture

### Tailwind CSS Classes

**Color Palette:**
- Primary: `primary-50` to `primary-900` (blue shades)
- Status colors: green, red, yellow, blue

**Key Utilities:**
- Responsive: `sm:`, `md:`, `lg:`, `xl:`
- Animations: `animate-spin`, `animate-slide-in`
- Shadows: `shadow-sm`, `shadow-lg`, `shadow-xl`

**Custom Animations:**
```css
@keyframes slide-in {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
```

---

## Type Definitions

### User Type
```typescript
interface User {
  email: string;
  accessToken?: string;
}
```

### API Response Types
```typescript
interface CircleAuthResponse {
  authorized: boolean;
  message: string;
  accessToken?: string;
}
```

### Toast Types
```typescript
type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastState {
  id: number;
  message: string;
  type: ToastType;
}
```

---

## Security Layers

1. **Environment Variables**: API tokens never in client code
2. **Backend Proxy**: Circle API calls from server only
3. **Protected Routes**: Authentication checks before rendering
4. **CORS Configuration**: Restrict API access
5. **Input Validation**: Email format validation
6. **HTTPS**: Secure transport (production)

---

## Build Output

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── vendor-[hash].js
└── vite.svg
```

**Production Build:**
- Minified JavaScript
- Optimized CSS
- Code splitting
- Tree shaking
- Source maps (optional)

---

## Development vs Production

### Development
- Hot Module Replacement (HMR)
- Source maps enabled
- Detailed error messages
- Backend proxy through Vite
- localhost URLs

### Production
- Minified assets
- Production React build
- Error tracking integration
- CDN for static assets
- Custom domain URLs
- Environment-specific API endpoints

---

## Next Steps

To extend this project:

1. **Add Features**: Implement feature cards in Dashboard
2. **Testing**: Add Jest + React Testing Library
3. **E2E Tests**: Add Playwright or Cypress
4. **Monitoring**: Integrate Sentry for error tracking
5. **Analytics**: Add Google Analytics or Plausible
6. **CI/CD**: Set up GitHub Actions
7. **Documentation**: Add JSDoc comments
8. **Accessibility**: ARIA labels and keyboard navigation
9. **Internationalization**: Multi-language support
10. **Performance**: Code splitting, lazy loading

---

For more information, see:
- [README.md](README.md) - Complete documentation
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Quick start guide
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment instructions
