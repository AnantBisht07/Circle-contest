# Authentication Flow Diagram

Visual representation of how the Circle.so authentication works in this application.

---

## 🔄 Complete Authentication Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                         USER JOURNEY                              │
└──────────────────────────────────────────────────────────────────┘

                    ┌─────────────────┐
                    │  User Opens App │
                    │ localhost:5173  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   AuthContext   │
                    │ Check Session   │
                    └────────┬────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
        ┌───────▼──────┐         ┌───────▼──────┐
        │ Session Found│         │  No Session  │
        │ (localStorage)         │              │
        └───────┬──────┘         └───────┬──────┘
                │                        │
    ┌───────────▼──────────┐   ┌─────────▼─────────┐
    │ Redirect to Dashboard│   │  Show Auth Page   │
    └──────────────────────┘   └─────────┬─────────┘
                                          │
                           ┌──────────────┴──────────────┐
                           │                             │
                  ┌────────▼────────┐         ┌─────────▼─────────┐
                  │  Email Method   │         │  Google Method    │
                  └────────┬────────┘         └─────────┬─────────┘
                           │                            │
                           │                            │
┌──────────────────────────────────────────────────────────────────┐
│                     EMAIL AUTHENTICATION                          │
└──────────────────────────────────────────────────────────────────┘

1. User enters email
   ↓
2. Click "Check Access"
   ↓
3. Frontend validation
   ├─ Empty? → Show error toast
   ├─ Invalid format? → Show error toast
   └─ Valid? → Continue
   ↓
4. Show loading spinner
   ↓
5. Call: circleAuth.verifyCircleMember(email)
   ↓
6. POST to /api/verify-member
   {
     email: "user@example.com"
   }
   ↓
7. Backend receives request
   ↓
8. Backend calls Circle.so API
   POST https://app.circle.so/api/v1/headless/auth_token
   Headers: {
     Authorization: "Bearer CIRCLE_API_TOKEN",
     Content-Type: "application/json"
   }
   Body: {
     email: "user@example.com"
   }
   ↓
9. Circle API response
   ├─ 200 (Member found)
   │  └─ { access_token: "xxx" }
   │     ↓
   │  Backend returns:
   │  {
   │    authorized: true,
   │    message: "Access granted...",
   │    accessToken: "xxx"
   │  }
   │     ↓
   │  Frontend:
   │  ├─ Show success toast
   │  ├─ Call AuthContext.login(email, token)
   │  ├─ Save to localStorage
   │  └─ Navigate to /dashboard
   │
   └─ 401/404 (Not a member)
      └─ Backend returns:
         {
           authorized: false,
           message: "You are not authorized..."
         }
         ↓
      Frontend:
      ├─ Show error toast
      └─ Stay on auth page


┌──────────────────────────────────────────────────────────────────┐
│                    GOOGLE AUTHENTICATION                          │
└──────────────────────────────────────────────────────────────────┘

1. User clicks "Sign in with Google"
   ↓
2. Google OAuth popup opens
   ↓
3. User selects Google account
   ↓
4. Google authenticates user
   ↓
5. Google returns credential response
   {
     credential: "JWT_TOKEN_HERE"
   }
   ↓
6. Frontend decodes JWT token
   Extract email from payload
   ↓
7. Email extracted?
   ├─ No → Show error toast
   └─ Yes → Continue with email
   ↓
8. Call: circleAuth.verifyCircleMember(email)

   [SAME FLOW AS EMAIL METHOD FROM STEP 5 ONWARDS]


┌──────────────────────────────────────────────────────────────────┐
│                      PROTECTED ROUTES                             │
└──────────────────────────────────────────────────────────────────┘

User tries to access /dashboard
   ↓
ProtectedRoute wrapper checks:
useAuth().isAuthenticated
   ↓
   ├─ TRUE (user logged in)
   │  └─ Render Dashboard component
   │
   └─ FALSE (not logged in)
      └─ <Navigate to="/" replace />


┌──────────────────────────────────────────────────────────────────┐
│                       LOGOUT FLOW                                 │
└──────────────────────────────────────────────────────────────────┘

1. User clicks "Logout" on Dashboard
   ↓
2. Call AuthContext.logout()
   ↓
3. Clear user state
   ↓
4. Remove from localStorage
   ↓
5. Navigate to "/"
   ↓
6. Show Auth page


┌──────────────────────────────────────────────────────────────────┐
│                   SESSION PERSISTENCE                             │
└──────────────────────────────────────────────────────────────────┘

On App Load:
   ↓
AuthContext initializes
   ↓
useEffect runs
   ↓
Read localStorage for "circle_auth_user"
   ↓
   ├─ Found?
   │  └─ Parse JSON
   │     └─ Set user state
   │        └─ Redirect to dashboard
   │
   └─ Not found?
      └─ Leave user as null
         └─ Show auth page
```

---

## 🔐 Data Flow Diagram

```
┌─────────────┐
│   Browser   │
│  (Client)   │
└──────┬──────┘
       │
       │ 1. Email/Google Sign-in
       ▼
┌──────────────┐
│   Frontend   │
│ React App    │ ← Vite Dev Server (localhost:5173)
│              │
│ Components:  │
│ - AuthPage   │
│ - Dashboard  │
│              │
│ Services:    │
│ - circleAuth│ ─────────┐
│ - googleAuth│           │
└──────────────┘           │
                          │ 2. POST /api/verify-member
                          │    { email: "..." }
                          │
                          ▼
                   ┌──────────────┐
                   │   Backend    │
                   │ Express API  │ ← Node Server (localhost:3001)
                   │              │
                   │ Endpoints:   │
                   │ - verify-    │
                   │   member     │
                   └──────┬───────┘
                          │
                          │ 3. POST Circle API
                          │    Authorization: Bearer TOKEN
                          │    { email: "..." }
                          │
                          ▼
                   ┌──────────────┐
                   │  Circle.so   │
                   │     API      │
                   │              │
                   │ Headless     │
                   │ Auth         │
                   └──────┬───────┘
                          │
                          │ 4. Response
                          │    200: Member found
                          │    401/404: Not a member
                          ▼
                   ┌──────────────┐
                   │   Backend    │
                   │  Response    │
                   └──────┬───────┘
                          │
                          │ 5. { authorized: true/false }
                          ▼
┌──────────────┐
│   Frontend   │
│  Update UI   │
└──────┬───────┘
       │
       │ 6. Save to localStorage
       │    Navigate to dashboard
       ▼
┌──────────────┐
│   Browser    │
│  Dashboard   │
└──────────────┘
```

---

## 🎯 Component Interaction

```
┌────────────────────────────────────────────────────────┐
│                     App.tsx                            │
│                                                        │
│  ┌──────────────────────────────────────────────┐    │
│  │         GoogleOAuthProvider                  │    │
│  │                                              │    │
│  │  ┌────────────────────────────────────────┐ │    │
│  │  │          AuthProvider                  │ │    │
│  │  │  (Context: user, login, logout)        │ │    │
│  │  │                                        │ │    │
│  │  │  ┌──────────────────────────────────┐ │ │    │
│  │  │  │          Router                  │ │ │    │
│  │  │  │                                  │ │ │    │
│  │  │  │  Route: "/"                      │ │ │    │
│  │  │  │  ┌────────────────────────────┐  │ │ │    │
│  │  │  │  │     RootRedirect           │  │ │ │    │
│  │  │  │  │  (checks auth)             │  │ │ │    │
│  │  │  │  │   │                        │  │ │ │    │
│  │  │  │  │   ├─ Authenticated?        │  │ │ │    │
│  │  │  │  │   │   └─> Dashboard        │  │ │ │    │
│  │  │  │  │   │                        │  │ │ │    │
│  │  │  │  │   └─ Not authenticated?    │  │ │ │    │
│  │  │  │  │       └─> AuthPage         │  │ │ │    │
│  │  │  │  └────────────────────────────┘  │ │ │    │
│  │  │  │                                  │ │ │    │
│  │  │  │  Route: "/dashboard"             │ │ │    │
│  │  │  │  ┌────────────────────────────┐  │ │ │    │
│  │  │  │  │    ProtectedRoute          │  │ │ │    │
│  │  │  │  │    (checks auth)           │  │ │ │    │
│  │  │  │  │      │                     │  │ │ │    │
│  │  │  │  │      └─> Dashboard         │  │ │ │    │
│  │  │  │  └────────────────────────────┘  │ │ │    │
│  │  │  └──────────────────────────────────┘ │ │    │
│  │  └────────────────────────────────────────┘ │    │
│  └──────────────────────────────────────────────┘    │
└────────────────────────────────────────────────────────┘
```

---

## 📊 State Management Flow

```
┌───────────────────────────────────────────────────────────┐
│                  AuthContext State                        │
├───────────────────────────────────────────────────────────┤
│                                                           │
│  Initial State:                                           │
│  {                                                        │
│    user: null,                                            │
│    isAuthenticated: false                                 │
│  }                                                        │
│                                                           │
│  After successful login:                                  │
│  {                                                        │
│    user: {                                                │
│      email: "user@example.com",                           │
│      accessToken: "circle_token_xxx"                      │
│    },                                                     │
│    isAuthenticated: true                                  │
│  }                                                        │
│                                                           │
│  Synced with:                                             │
│  localStorage["circle_auth_user"] = JSON.stringify(user)  │
│                                                           │
└───────────────────────────────────────────────────────────┘

Actions:
┌──────────────────────────────────────────────────────┐
│ login(email, accessToken)                            │
│  1. Create user object                               │
│  2. Set state: setUser({ email, accessToken })       │
│  3. Save to localStorage                             │
│  4. isAuthenticated becomes true                     │
└──────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│ logout()                                             │
│  1. Set state: setUser(null)                         │
│  2. Remove from localStorage                         │
│  3. isAuthenticated becomes false                    │
└──────────────────────────────────────────────────────┘
```

---

## 🔄 Error Handling Flow

```
API Call → Error Occurs
    ↓
    ├─ Axios Error (Network/API)
    │  ├─ 401/404 → Not authorized
    │  │  └─> Show error toast
    │  │      "You are not authorized..."
    │  │
    │  ├─ 500 → Server error
    │  │  └─> Show error toast
    │  │      "Error verifying membership..."
    │  │
    │  └─ Network timeout
    │     └─> Show error toast
    │         "Network error..."
    │
    └─ Unexpected Error
       └─> Catch all handler
           └─> Show error toast
               "An unexpected error occurred..."
```

---

## 📱 Responsive Layout Flow

```
Screen Size Detection
    ↓
    ├─ Mobile (< 768px)
    │  └─> Single column layout
    │     Cards stack vertically
    │
    ├─ Tablet (768px - 1024px)
    │  └─> 2-column grid
    │     Cards in 2 columns
    │
    └─ Desktop (> 1024px)
       └─> 3-column grid
          Cards in 3 columns
```

---

## 🎨 UI State Transitions

```
┌─────────────────────────────────────────────────────┐
│                 AuthPage States                      │
└─────────────────────────────────────────────────────┘

Initial State
    ↓
[Email Input] [Check Access Button]
[Sign in with Google Button]
    ↓
User enters email & clicks button
    ↓
Loading State
[Email Input (disabled)]
[Button with Spinner + "Verifying..."]
    ↓
    ├─ Success
    │  └─> Toast (green) "Access granted..."
    │      Navigate to /dashboard
    │
    └─ Error
       └─> Toast (red) "Error message..."
           Return to initial state


┌─────────────────────────────────────────────────────┐
│                Dashboard States                      │
└─────────────────────────────────────────────────────┘

Protected Route Check
    ↓
Authenticated? → YES
    ↓
Show Dashboard
[Header with email and Logout button]
[Welcome message]
[Feature cards grid]
    ↓
User clicks Logout
    ↓
Call logout()
    ↓
Clear session
    ↓
Navigate to "/"
```

---

## 🔐 Security Flow

```
┌──────────────────────────────────────────────────────┐
│              Client-Side (Browser)                   │
│                                                      │
│  ❌ NO Circle API Token                              │
│  ❌ NO Direct Circle API Calls                       │
│  ✅ Only user email & session token                  │
│                                                      │
└────────────┬─────────────────────────────────────────┘
             │
             │ POST /api/verify-member
             │ { email: "user@example.com" }
             │
             ▼
┌──────────────────────────────────────────────────────┐
│              Server-Side (Express)                   │
│                                                      │
│  ✅ HAS Circle API Token (from .env)                 │
│  ✅ Validates email format                           │
│  ✅ Calls Circle API with token                      │
│  ✅ Returns only authorized/unauthorized             │
│                                                      │
└────────────┬─────────────────────────────────────────┘
             │
             │ POST to Circle.so
             │ Authorization: Bearer SECRET_TOKEN
             │
             ▼
┌──────────────────────────────────────────────────────┐
│                  Circle.so API                       │
│                                                      │
│  Verifies membership                                 │
│  Returns 200 (member) or 401/404 (not member)       │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## 🎯 Quick Reference

### Entry Points
- **Frontend**: `src/main.tsx` → `src/App.tsx`
- **Backend**: `api/server.ts`

### Key Functions
- **Login**: `AuthContext.login(email, token)`
- **Logout**: `AuthContext.logout()`
- **Verify**: `circleAuth.verifyCircleMember(email)`
- **Decode Google Token**: `googleAuth.decodeGoogleToken(token)`

### Storage
- **Key**: `circle_auth_user`
- **Value**: `{ email: string, accessToken?: string }`
- **Location**: `localStorage`

### API Endpoints
- **POST** `/api/verify-member`
  - Request: `{ email: string }`
  - Response: `{ authorized: boolean, message: string, accessToken?: string }`

---

For more details, see:
- [README.md](README.md) - Full documentation
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - File organization
- [QUICK_START.md](QUICK_START.md) - Setup guide
