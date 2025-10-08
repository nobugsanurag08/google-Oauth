# 🚀 MERN Stack Authentication App

A complete, production-ready authentication system built with the MERN stack, featuring JWT authentication, OAuth integration, and modern security practices.

## ✨ Features

### 🔐 Authentication Methods
- **Email/Password Registration & Login**
- **Google OAuth 2.0 Integration**
- **GitHub OAuth Integration**
- **JWT Token Management**
- **Password Reset Functionality**
- **Email Verification**

### 🛡️ Security Features
- **Password Hashing** with bcrypt
- **JWT Token Expiration**
- **Rate Limiting**
- **Input Validation**
- **CORS Configuration**
- **Environment Variables**
- **Helmet Security Headers**

### 🎨 Frontend Features
- **Responsive Design** with Material-UI
- **Loading States** and Error Handling
- **Form Validation** with Formik & Yup
- **Protected Routes**
- **User Dashboard**
- **Admin Panel**
- **Profile Management**

### 🧪 Testing
- **Backend Unit Tests** with Jest
- **Frontend Component Tests** with React Testing Library
- **API Integration Tests**

## 🏗️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication tokens
- **Passport.js** - Authentication middleware
- **bcryptjs** - Password hashing
- **Jest** - Testing framework

### Frontend
- **React** - UI library
- **Material-UI** - Component library
- **React Router** - Routing
- **Axios** - HTTP client
- **Formik & Yup** - Form handling
- **React Testing Library** - Testing

### OAuth Providers
- **Google OAuth 2.0**
- **GitHub OAuth**

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Google-login
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   # Copy environment example
   cp backend/env.example backend/.env
   
   # Edit backend/.env with your configuration
   ```

4. **Start the application**
   ```bash
   # Development mode (both frontend and backend)
   npm run dev
   
   # Or start individually
   npm run server  # Backend only
   npm run client  # Frontend only
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/api/health

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/mern-auth

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRE=30d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Email (Optional)
EMAIL_FROM=noreply@yourapp.com
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
SESSION_SECRET=your-session-secret
```

### OAuth Setup

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:5000/api/auth/google/callback`
   - `http://localhost:3000/auth/callback` (for production)

#### GitHub OAuth
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL:
   - `http://localhost:5000/api/auth/github/callback`

## 📁 Project Structure

```
Google-login/
├── backend/
│   ├── config/
│   │   └── passport.js          # Passport configuration
│   ├── middleware/
│   │   └── auth.js              # Authentication middleware
│   ├── models/
│   │   └── User.js              # User model
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── user.js              # User management routes
│   ├── utils/
│   │   └── sendEmail.js         # Email utility
│   ├── tests/
│   │   └── auth.test.js         # Backend tests
│   ├── server.js                # Main server file
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Profile.js
│   │   │   ├── Admin.js
│   │   │   └── AuthCallback.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── package.json                 # Root package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | User login | Public |
| GET | `/me` | Get current user | Private |
| POST | `/logout` | User logout | Private |
| POST | `/refresh` | Refresh token | Public |
| GET | `/verify-email/:token` | Verify email | Public |
| POST | `/forgot-password` | Forgot password | Public |
| PUT | `/reset-password/:token` | Reset password | Public |
| GET | `/google` | Google OAuth | Public |
| GET | `/google/callback` | Google OAuth callback | Public |
| GET | `/github` | GitHub OAuth | Public |
| GET | `/github/callback` | GitHub OAuth callback | Public |

### User Routes (`/api/user`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| PUT | `/profile` | Update profile | Private |
| PUT | `/change-password` | Change password | Private |
| DELETE | `/account` | Delete account | Private |
| GET | `/all` | Get all users | Admin |
| GET | `/:id` | Get user by ID | Admin |
| PUT | `/:id/role` | Update user role | Admin |
| DELETE | `/:id` | Delete user | Admin |

## 🧪 Testing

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

### Run All Tests
```bash
npm test
```

## 🚀 Deployment

### Backend Deployment (Railway/Render)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically

### Frontend Deployment (Vercel/Netlify)
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `frontend/build`
4. Deploy

### Environment Variables for Production
- Update `CLIENT_URL` to your frontend URL
- Use MongoDB Atlas for database
- Set `NODE_ENV=production`
- Use strong, unique secrets

## 🔒 Security Best Practices

### Implemented
- ✅ Password hashing with bcrypt
- ✅ JWT token expiration
- ✅ Rate limiting
- ✅ Input validation
- ✅ CORS configuration
- ✅ Helmet security headers
- ✅ Environment variables
- ✅ HTTPS enforcement (production)

### Additional Recommendations
- Use HTTPS in production
- Implement refresh token rotation
- Add CSRF protection
- Use secure session storage
- Implement account lockout
- Add two-factor authentication
- Regular security audits

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check MongoDB is running
   - Verify connection string
   - Check network connectivity

2. **OAuth Redirect Issues**
   - Verify redirect URIs in OAuth apps
   - Check environment variables
   - Ensure HTTPS in production

3. **JWT Token Issues**
   - Check JWT_SECRET is set
   - Verify token expiration
   - Check token format

4. **Email Not Sending**
   - Verify email credentials
   - Check SMTP settings
   - Test with different email providers

## 📚 Learning Resources

### Authentication Concepts
- [JWT.io](https://jwt.io/) - JWT token debugger
- [OAuth 2.0](https://oauth.net/2/) - OAuth documentation
- [Passport.js](http://www.passportjs.org/) - Authentication middleware

### MERN Stack
- [MongoDB University](https://university.mongodb.com/) - Free MongoDB courses
- [React Documentation](https://reactjs.org/docs/) - Official React docs
- [Express.js Guide](https://expressjs.com/en/guide/routing.html) - Express routing

### Security
- [OWASP Top 10](https://owasp.org/www-project-top-ten/) - Security vulnerabilities
- [Node.js Security](https://nodejs.org/en/docs/guides/security/) - Node.js security best practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Material-UI for the component library
- Passport.js for authentication strategies
- MongoDB for the database
- React team for the amazing framework

---

**Happy Coding! 🎉**

For questions or support, please open an issue on GitHub.
