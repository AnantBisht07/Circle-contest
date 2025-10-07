# 🔧 Troubleshooting Guide - Circle.so Dashboard

## Common Issues and Solutions

---

## ❌ "Oops! Something went wrong" - Failed to load dashboard data

### Symptoms
- Error screen appears after login
- Message: "Failed to load dashboard data. Please try again."

### Solutions

#### 1. **Check Browser Console** (Most Important!)
Press `F12` to open DevTools and check the Console tab for error messages.

#### 2. **API Token Issue**
The Circle.so API token might be incorrect or missing.

**Fix:**
```bash
# Check your .env file
cat .env

# Make sure it has:
VITE_CIRCLE_API_TOKEN=your_actual_token_here
```

**Restart the dev server after changing .env:**
```bash
npm run dev
```

#### 3. **CORS Issue**
The Circle.so API might be blocking requests from your localhost.

**What you'll see in console:**
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Fix:**
For development, the app now uses **mock data** when the API fails. This will let you see and test the dashboard UI.

#### 4. **API Endpoint Not Available**
The Circle.so API v2 endpoints might not be available for your account.

**Fix:**
The app will automatically fall back to mock data in development mode.

**To enable mock data explicitly:**
The updated code already does this! If the API fails in development (`npm run dev`), it will automatically show mock data.

---

## 🔍 **What I Just Fixed**

I've updated the `circleApi.ts` file with the following improvements:

### ✅ **Flexible API Response Handling**
The API mapper now handles different response structures:
- `community_members` array
- `members` array
- Direct object response
- Missing fields with safe defaults

### ✅ **Mock Data Fallback**
When the API fails in development mode:
- **Mock user data** is created automatically
- **Mock courses** are provided (3 sample courses)
- You can see the full dashboard UI working

### ✅ **Better Error Messages**
- Console logs show what's happening
- Error details are logged
- Helpful warnings guide debugging

### ✅ **Safe Defaults**
All fields have fallback values:
- Missing points → 0
- Missing level → 1
- Missing tags → empty array
- etc.

---

## 🧪 **Testing the Fix**

### Step 1: Clear Browser Cache
```
1. Press Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
2. Select "Cached images and files"
3. Click "Clear data"
```

### Step 2: Restart Dev Server
```bash
# Stop current server (Ctrl+C)
# Then restart
npm run dev
```

### Step 3: Try Logging In Again
```
1. Go to http://localhost:5173
2. Enter your email
3. Click "Continue with Email"
```

### What Should Happen Now:

**If API Works:**
- ✅ Real data from Circle.so is loaded
- ✅ Dashboard shows your actual stats

**If API Fails (Development Mode):**
- ✅ Mock data is loaded instead
- ✅ Dashboard shows with sample data
- ⚠️ Console shows: "Using mock data for development"

---

## 📊 **Understanding the Console Logs**

Open browser console (F12) and look for these messages:

### ✅ Success Case:
```
Fetching user data for: user@example.com
API Response: {community_members: [...]}
Dashboard data loaded successfully
```

### ⚠️ Mock Data Case:
```
Fetching user data for: user@example.com
Error fetching user by email: [error details]
Using mock data for development
Dashboard data loaded successfully
```

### ❌ Production Error Case:
```
Fetching user data for: user@example.com
Error fetching user by email: [error details]
Failed to fetch user data
```

---

## 🔑 **API Token Verification**

### Check if Token is Loaded:
Open browser console and type:
```javascript
import.meta.env.VITE_CIRCLE_API_TOKEN
```

### Should return:
```
"NvfWgJHmXZJdhxJz6nkjZtvaV5XePZQe" // or your actual token
```

### If it returns `undefined`:
1. Check `.env` file exists in project root
2. Variable name must start with `VITE_`
3. Restart dev server

---

## 🌐 **Network Tab Debugging**

### Check the API Request:
1. Open DevTools (F12)
2. Go to "Network" tab
3. Click "XHR" filter
4. Try logging in
5. Look for request to `community_members/search`

### Check for:
- **Status Code**: Should be 200 (Success)
- **Request Headers**: Should have `Authorization: Bearer ...`
- **Response**: Should contain user data

### Common Issues:
- **401 Unauthorized**: Token is invalid
- **404 Not Found**: Endpoint doesn't exist
- **CORS Error**: API blocking requests

---

## 🛠️ **Force Mock Data Mode**

If you want to always use mock data for UI testing:

### Option 1: Comment out API call
In `src/services/circleApi.ts`, line ~50:

```typescript
export const fetchUserByEmail = async (email: string): Promise<CircleMember | null> => {
  // Temporarily force mock data
  if (import.meta.env.DEV) {
    return createMockMember(email);
  }

  // ... rest of code
};
```

### Option 2: Use environment variable
Add to `.env`:
```
VITE_USE_MOCK_DATA=true
```

Then update the code to check for this variable.

---

## 📝 **Sample Mock Data**

The mock data includes:

**User Profile:**
- Name: (derived from email)
- Points: 1,250
- Level: 3 (Explorer)
- Progress: 65%
- Posts: 15
- Comments: 42
- Badges: ['active', 'contributor', 'beginner']

**Courses:**
1. React Fundamentals (75% complete)
2. TypeScript Essentials (90% complete)
3. Node.js Backend Development (48% complete)

---

## 🐛 **Still Having Issues?**

### Debug Checklist:
- [ ] `.env` file exists with `VITE_CIRCLE_API_TOKEN`
- [ ] Dev server restarted after `.env` changes
- [ ] Browser cache cleared
- [ ] Console shows error messages
- [ ] Network tab shows API requests
- [ ] No JavaScript errors in console

### Get More Info:
```bash
# Check if .env file exists
ls -la .env

# Check Node version (should be 14+)
node --version

# Check npm version
npm --version

# Reinstall dependencies
rm -rf node_modules
npm install
```

---

## ✅ **Expected Behavior Now**

With the fixes I've made:

### Development Mode (`npm run dev`):
- ✅ API call attempted first
- ✅ If fails → Mock data loaded automatically
- ✅ Dashboard always shows (with real or mock data)
- ✅ Console shows which data source is used

### Production Mode (`npm run build`):
- ❌ API call attempted
- ❌ If fails → Error shown (no mock data)
- ℹ️ User must fix API connection

---

## 🎯 **Quick Fix Summary**

**What I changed:**
1. ✅ Added `mapToCircleMember()` function for flexible response handling
2. ✅ Added `createMockMember()` for development fallback
3. ✅ Added `createMockCourses()` for course data
4. ✅ Better error logging and console messages
5. ✅ Safe defaults for all fields

**What you should do:**
1. Refresh your browser (Ctrl+F5)
2. Try logging in again
3. Check console for messages
4. Dashboard should load with mock data if API fails

---

## 📞 **Need More Help?**

### Check These Files:
- `src/services/circleApi.ts` - API integration
- `src/components/Dashboard.tsx` - Main component
- `.env` - Environment variables

### Console Commands to Try:
```javascript
// Check if in dev mode
import.meta.env.DEV  // should be true

// Check token
import.meta.env.VITE_CIRCLE_API_TOKEN

// Check mode
import.meta.env.MODE  // should be "development"
```

---

**The dashboard should now work with mock data even if the API fails! Try it out! 🚀**
