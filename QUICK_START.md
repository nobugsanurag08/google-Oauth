# ⚡ Quick Start Guide - 5 Minutes to Running App

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies (2 minutes)
```bash
cd /Users/anurag/Documents/anurag-workspace/personal/Google-login
npm run install-all
```

### 2. Setup Environment (1 minute)
```bash
# Copy environment file
cp backend/env.example backend/.env

# Edit with your MongoDB URI (use local MongoDB or Atlas)
nano backend/.env
```

**Minimum required .env setup:**
```env
MONGODB_URI=mongodb://localhost:27017/mern-auth
JWT_SECRET=your-super-secret-jwt-key-here
JWT_REFRESH_SECRET=your-refresh-token-secret
SESSION_SECRET=your-session-secret
```

### 3. Start MongoDB (1 minute)
```bash
# If using local MongoDB
brew services start mongodb-community

# Or use MongoDB Atlas (cloud) - no local setup needed
```

### 4. Run the Application (1 minute)
```bash
npm run dev
```

### 5. Test the App
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5001/api/health
- **Register a new user** and test login!

## 🎯 What You Get

✅ **Complete Authentication System**
- Email/Password registration & login
- JWT token management
- Password hashing with bcrypt
- Input validation

✅ **Modern React Frontend**
- Material-UI components
- Responsive design
- Protected routes
- User dashboard

✅ **Secure Backend API**
- Express.js server
- MongoDB integration
- Rate limiting
- CORS configuration

✅ **Production Ready**
- Environment configuration
- Error handling
- Security middleware
- Testing setup

## 🔧 Optional: Add OAuth (Google/GitHub)

1. **Google OAuth:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create OAuth 2.0 credentials
   - Add to .env: `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

2. **GitHub OAuth:**
   - Go to [GitHub Developer Settings](https://github.com/settings/developers)
   - Create OAuth App
   - Add to .env: `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`

## 📚 Next Steps

1. **Read the Documentation:**
   - `README.md` - Complete project overview
   - `SETUP_GUIDE.md` - Detailed setup instructions
   - `INTERVIEW_GUIDE.md` - Technical concepts and interview prep

2. **Explore the Code:**
   - Backend: `backend/` folder
   - Frontend: `frontend/src/` folder
   - Tests: `backend/tests/` and `frontend/src/components/__tests__/`

3. **Customize:**
   - Add your own features
   - Modify the UI
   - Add more OAuth providers
   - Implement additional security features

## 🆘 Need Help?

- **Setup Issues:** Check `SETUP_GUIDE.md`
- **Technical Questions:** Check `INTERVIEW_GUIDE.md`
- **Code Understanding:** Check `README.md`

## 🎉 You're Ready!

You now have a complete MERN authentication application running locally. This is perfect for:

- **Learning** MERN stack development
- **Portfolio** projects
- **Interview** preparation
- **Production** applications

**Happy coding! 🚀**
