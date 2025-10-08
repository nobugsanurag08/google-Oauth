# 🚀 Complete Setup Guide - MERN Authentication App

This guide will walk you through setting up the complete MERN authentication application from scratch.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (local or Atlas account) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)
- **Code Editor** (VS Code recommended) - [Download here](https://code.visualstudio.com/)

## 🛠️ Step-by-Step Setup

### Step 1: Clone and Install Dependencies

```bash
# Navigate to your project directory
cd /Users/anurag/Documents/anurag-workspace/personal/Google-login

# Install all dependencies (root, backend, and frontend)
npm run install-all
```

### Step 2: Database Setup

#### Option A: Local MongoDB
```bash
# Start MongoDB service (macOS with Homebrew)
brew services start mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

#### Option B: MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Whitelist your IP address

### Step 3: Environment Configuration

```bash
# Copy the environment example file
cp backend/env.example backend/.env

# Edit the .env file with your configuration
nano backend/.env
```

**Required Environment Variables:**

```env
# Database
MONGODB_URI=mongodb://localhost:27017/mern-auth
# For Atlas: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-auth

# JWT Secrets (Generate strong random strings)
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your-refresh-token-secret-here
JWT_REFRESH_EXPIRE=30d

# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
SESSION_SECRET=your-session-secret-here
```

### Step 4: OAuth Setup

#### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Set application type to "Web application"
6. Add authorized redirect URIs:
   - `http://localhost:5000/api/auth/google/callback`
7. Copy Client ID and Client Secret

#### GitHub OAuth Setup
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - Application name: "MERN Auth App"
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:5000/api/auth/github/callback`
4. Copy Client ID and Client Secret

**Add OAuth credentials to .env:**
```env
# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

### Step 5: Email Configuration (Optional)

For password reset and email verification:

```env
# Email Configuration
EMAIL_FROM=noreply@yourapp.com
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

**Gmail Setup:**
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in EMAIL_PASSWORD

### Step 6: Start the Application

```bash
# Start both frontend and backend in development mode
npm run dev

# Or start individually:
# Backend only
npm run server

# Frontend only
npm run client
```

### Step 7: Verify Installation

1. **Backend Health Check:**
   - Open: http://localhost:5000/api/health
   - Should return: `{"status":"OK","message":"Server is running"}`

2. **Frontend Application:**
   - Open: http://localhost:3000
   - Should show the home page

3. **Test Registration:**
   - Click "Register"
   - Fill in the form
   - Check console for any errors

## 🧪 Testing the Application

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### Manual Testing Checklist

- [ ] User registration with email/password
- [ ] User login with email/password
- [ ] Google OAuth login
- [ ] GitHub OAuth login
- [ ] Protected routes (Dashboard, Profile)
- [ ] Admin panel (if user role is admin)
- [ ] Profile update
- [ ] Password change
- [ ] Logout functionality

## 🚀 Production Deployment

### Backend Deployment (Railway/Render)

1. **Railway:**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login and deploy
   railway login
   railway init
   railway up
   ```

2. **Render:**
   - Connect GitHub repository
   - Set build command: `npm install`
   - Set start command: `npm start`
   - Add environment variables

### Frontend Deployment (Vercel/Netlify)

1. **Vercel:**
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Deploy
   cd frontend
   vercel
   ```

2. **Netlify:**
   - Connect GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `frontend/build`

### Production Environment Variables

Update your production environment with:
```env
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.com
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-auth
```

## 🔧 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB is running: `brew services start mongodb-community`
- Check connection string in .env
- For Atlas: verify IP whitelist and credentials

#### 2. OAuth Redirect URI Mismatch
```
Error: redirect_uri_mismatch
```
**Solution:**
- Verify redirect URIs in OAuth app settings
- Check CLIENT_URL in environment variables
- Ensure URLs match exactly (including http/https)

#### 3. JWT Token Issues
```
Error: jwt malformed
```
**Solution:**
- Check JWT_SECRET is set in .env
- Verify token format in requests
- Check token expiration

#### 4. CORS Errors
```
Error: Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Check CLIENT_URL in backend .env
- Verify CORS configuration in server.js
- Ensure frontend URL matches CLIENT_URL

#### 5. Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:**
- Kill process using port: `lsof -ti:5000 | xargs kill -9`
- Or change PORT in .env file

### Debug Mode

Enable debug logging:
```env
DEBUG=app:*
NODE_ENV=development
```

### Database Debugging

```javascript
// Add to server.js for MongoDB debugging
mongoose.set('debug', true);
```

## 📊 Monitoring and Logging

### Application Monitoring

```javascript
// Add to server.js
const morgan = require('morgan');
app.use(morgan('combined'));

// Error tracking
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  process.exit(1);
});
```

### Performance Monitoring

```javascript
// Add response time middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`);
  });
  next();
});
```

## 🔒 Security Checklist

Before going to production:

- [ ] Change all default secrets
- [ ] Use HTTPS in production
- [ ] Set secure cookie options
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Set up proper CORS
- [ ] Implement proper error handling
- [ ] Add request logging
- [ ] Set up monitoring

## 📚 Next Steps

### Learning Path

1. **Week 1:** Understand the codebase structure
2. **Week 2:** Implement additional features (password reset, email verification)
3. **Week 3:** Add more OAuth providers (Facebook, Twitter)
4. **Week 4:** Implement advanced features (2FA, role-based permissions)
5. **Week 5:** Add testing and CI/CD
6. **Week 6:** Deploy to production

### Additional Features to Implement

- [ ] Two-factor authentication (2FA)
- [ ] Social login (Facebook, Twitter, LinkedIn)
- [ ] Password strength meter
- [ ] Account lockout after failed attempts
- [ ] Session management
- [ ] Audit logging
- [ ] API rate limiting per user
- [ ] File upload for avatars
- [ ] Real-time notifications
- [ ] Multi-language support

### Advanced Topics

- [ ] Microservices architecture
- [ ] GraphQL API
- [ ] Redis caching
- [ ] Message queues
- [ ] Docker containerization
- [ ] Kubernetes deployment
- [ ] Load balancing
- [ ] Database sharding

## 🆘 Getting Help

### Resources

- **Documentation:** Check the README.md and INTERVIEW_GUIDE.md
- **Issues:** Create GitHub issues for bugs
- **Community:** Stack Overflow, Reddit r/webdev
- **Courses:** MongoDB University, React documentation

### Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all environment variables are set
3. Check console logs for errors
4. Ensure all dependencies are installed
5. Verify MongoDB is running
6. Check OAuth app configurations

---

**Congratulations! 🎉**

You now have a complete, production-ready MERN authentication application. This project demonstrates:

- Modern authentication practices
- Security best practices
- Scalable architecture
- Professional code quality
- Comprehensive testing
- Production deployment readiness

Use this as a foundation for your own projects or as a learning resource for MERN stack development and authentication systems.

**Happy coding! 🚀**
