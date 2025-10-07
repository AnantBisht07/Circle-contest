# Quick Setup Guide

Get your Circle Community Authentication App running in 5 minutes!

## Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd api
npm install
cd ..
```

## Step 2: Configure Environment

```bash
# Copy the example environment file
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
CIRCLE_API_TOKEN=your_circle_api_token_here
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### Get Circle API Token:
1. Go to your Circle.so dashboard
2. Settings → API → Headless Auth
3. Copy your API token

### Get Google Client ID:
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create/Select project
3. APIs & Services → Credentials
4. Create OAuth 2.0 Client ID
5. Add `http://localhost:5173` to authorized origins
6. Copy Client ID

## Step 3: Run the App

Open **two terminal windows**:

**Terminal 1 (Backend API):**
```bash
cd api
npm run dev
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

## Step 4: Access the App

Open your browser and go to:
```
http://localhost:5173
```

## Testing the App

1. Enter an email address that's registered in your Circle community
2. Or click "Sign in with Google" with a Google account linked to a Circle member
3. If the email is a valid Circle member, you'll see the dashboard
4. If not, you'll see an authorization error

## File Structure Overview

```
├── src/
│   ├── components/       # React components
│   ├── context/         # Auth context for state management
│   ├── services/        # API integration services
│   └── hooks/           # Custom React hooks
├── api/                 # Backend Express server
└── .env                 # Your configuration (create this)
```

## Troubleshooting

### "Google Client ID not configured"
- Make sure you created the `.env` file
- Verify `VITE_GOOGLE_CLIENT_ID` is set correctly
- Restart the dev server after adding env variables

### "Circle API token not configured"
- Check that `CIRCLE_API_TOKEN` is in your `.env` file
- Verify the token is valid in Circle.so dashboard
- Restart the backend API server

### "Network error"
- Ensure both frontend (port 5173) and backend (port 3001) are running
- Check if ports are already in use
- Verify `VITE_API_URL=http://localhost:3001` in `.env`

## Next Steps

- Customize the dashboard UI in `src/components/Dashboard.tsx`
- Modify authentication messages in `api/verify-member.ts`
- Add your own protected content and features
- Deploy to production (see README.md for deployment guides)

## Need Help?

Check the full [README.md](README.md) for:
- Detailed documentation
- Security best practices
- Production deployment guides
- API endpoint specifications

---

Happy building! 🚀
