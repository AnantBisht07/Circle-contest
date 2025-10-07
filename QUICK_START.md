# 🚀 Quick Start Guide

Get your Circle Community Authentication App running in **3 minutes**!

## ⚡ Super Fast Setup

### 1️⃣ Install Everything (30 seconds)

```bash
npm run install:all
```

This installs dependencies for both frontend and backend.

### 2️⃣ Configure (1 minute)

```bash
# Copy environment template
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
CIRCLE_API_TOKEN=paste_your_circle_token_here
VITE_GOOGLE_CLIENT_ID=paste_your_google_client_id_here
```

**Quick Links:**
- [Get Circle Token →](https://app.circle.so/settings/api)
- [Get Google Client ID →](https://console.cloud.google.com/apis/credentials)

### 3️⃣ Run (30 seconds)

**Option A: Run Both Servers Together (Recommended)**

```bash
npm run start:all
```

**Option B: Run Separately**

Terminal 1:
```bash
npm run dev:api
```

Terminal 2:
```bash
npm run dev
```

### 4️⃣ Open Browser

```
http://localhost:5173
```

---

## ✅ Verify It Works

1. Enter your Circle community member email
2. Click "Check Access"
3. See dashboard ✨

---

## 🎯 Next Steps

- **Customize UI**: Edit `src/components/Dashboard.tsx`
- **Add Features**: Build on the existing components
- **Deploy**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Read Full Docs**: Check [README.md](README.md)

---

## 🆘 Troubleshooting

### "Google Client ID not configured"

```bash
# Make sure you created .env file
# Add VITE_GOOGLE_CLIENT_ID=your_id_here
# Restart dev server
```

### "Backend API connection error"

```bash
# Make sure API server is running on port 3001
cd api
npm run dev
```

### "Circle API token error"

```bash
# Verify CIRCLE_API_TOKEN is in .env file
# Check token is valid in Circle.so dashboard
# Restart API server
```

---

## 📚 Documentation Index

- **[QUICK_START.md](QUICK_START.md)** ← You are here!
- **[README.md](README.md)** - Complete documentation
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - File organization
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy to production
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Testing strategies

---

## 🎨 Tech Stack

- React + TypeScript
- Tailwind CSS
- Vite
- Express.js
- Circle.so API
- Google OAuth

---

## 📦 Available Scripts

```bash
npm run dev              # Start frontend dev server
npm run dev:api          # Start backend API server
npm run start:all        # Start both servers together
npm run install:all      # Install all dependencies
npm run build            # Build frontend for production
npm run build:api        # Build backend for production
```

---

## 🔐 Environment Variables

Required variables in `.env`:

```env
# Circle.so
CIRCLE_API_TOKEN=your_token_here

# Google OAuth
VITE_GOOGLE_CLIENT_ID=your_client_id_here

# API URL (default: http://localhost:3001)
VITE_API_URL=http://localhost:3001
```

---

## 🌟 Features

✅ Email authentication
✅ Google Sign-In
✅ Circle.so membership verification
✅ Protected dashboard
✅ Session persistence
✅ Toast notifications
✅ Loading states
✅ Responsive design
✅ Logout functionality

---

## 💡 Pro Tips

1. **Use Google Chrome** for best developer experience
2. **Keep both servers running** while developing
3. **Check browser console** for detailed errors
4. **Use valid Circle member email** for testing
5. **Clear localStorage** if having auth issues

---

## 🤝 Need Help?

1. Check [README.md](README.md) for detailed docs
2. See [TESTING_GUIDE.md](TESTING_GUIDE.md) for common issues
3. Review browser console for errors
4. Verify environment variables are set

---

**Ready to build?** Let's go! 🚀
