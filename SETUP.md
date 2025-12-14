# Installation & Getting Started Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js v14+ installed
- MongoDB running locally or access to MongoDB Atlas
- Git installed

### Step 1: Clone or Extract Project
```bash
cd path/to/athlete-training-system
```

### Step 2: Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/athlete_training
PORT=5000
NODE_ENV=development
```

Start backend:
```bash
npm start
```

You should see:
```
Connected to MongoDB successfully
Server running on port 5000
API Documentation: http://localhost:5000/api/docs
```

### Step 3: Frontend Setup (in another terminal)
```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`

## Detailed Setup

### MongoDB Setup

#### Local MongoDB
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
```

#### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `.env`:
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/athlete_training?retryWrites=true&w=majority
```

### Backend Development

#### Install Dependencies
```bash
cd backend
npm install
```

#### Create .env File
```bash
cp .env.example .env
```

#### Run Server
```bash
# Production
npm start

# Development with auto-reload
npm run dev
```

#### Test API
```bash
curl http://localhost:5000/api/health
curl http://localhost:5000/api/docs
```

### Frontend Development

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Start Dev Server
```bash
npm start
```

#### Build for Production
```bash
npm run build
```

## API Testing

### Using curl
```bash
# Get all athletes
curl http://localhost:5000/api/athletes

# Create athlete
curl -X POST http://localhost:5000/api/athletes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "sport": "Cricket",
    "age": 25
  }'
```

### Using Postman
1. Import API collection: Open Postman → File → New
2. Create requests for each endpoint
3. Test CRUD operations

### Using Browser
Visit: `http://localhost:5000/api/docs` for full API documentation

## Project File Structure

```
athlete-training-system/
├── .git/                    # Git repository
├── .gitignore              # Git ignore rules
├── README.md               # Main documentation
├── SETUP.md               # This file
│
├── backend/
│   ├── config/
│   │   ├── database.js     # MongoDB connection
│   │   └── logger.js       # Logging setup
│   ├── routes/
│   │   ├── athletes.js     # Athlete endpoints
│   │   ├── sessions.js     # Session endpoints
│   │   ├── analytics.js    # Analytics endpoints
│   │   └── recommendations.js
│   ├── server.js           # Express server
│   ├── package.json        # Dependencies
│   ├── .env.example        # Environment template
│   ├── .env                # Configuration (git ignored)
│   ├── .gitignore          # Backend git ignore
│   └── logs/              # Log files (git ignored)
│
└── frontend/
    ├── public/
    │   └── index.html      # HTML entry point
    ├── src/
    │   ├── components/     # React components
    │   ├── services/       # API service
    │   ├── styles/         # CSS styles
    │   ├── App.js          # Main component
    │   └── index.js        # React entry
    ├── package.json        # Dependencies
    ├── .gitignore          # Frontend git ignore
    └── build/             # Production build (git ignored)
```

## Common Issues & Solutions

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
- Start MongoDB: `mongod` (Windows) or `brew services start mongodb-community` (Mac)
- Verify connection string in `.env`
- Check MongoDB is running: `mongo` or `mongosh`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Kill process using port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### React App Won't Start
```
Error: npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solution:**
```bash
cd frontend
npm install --legacy-peer-deps
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Module Not Found Errors
```
Module not found: Can't resolve 'axios'
```

**Solution:**
```bash
# Reinstall dependencies
npm install

# Or install specific package
npm install axios
```

## Database Management

### View MongoDB Collections
```bash
# Connect to MongoDB
mongo

# or using mongosh (newer version)
mongosh

# Select database
use athlete_training

# View collections
show collections

# View documents
db.athletes.find()
db.training_sessions.find()

# Count documents
db.athletes.countDocuments()

# Drop collection
db.athletes.drop()

# Drop database
db.dropDatabase()
```

### Backup Database
```bash
# Export
mongodump --db athlete_training --out /path/to/backup

# Import
mongorestore --db athlete_training /path/to/backup/athlete_training
```

## Environment Variables

### Backend (.env)
```
# MongoDB connection
MONGODB_URI=mongodb://localhost:27017/athlete_training

# Server port
PORT=5000

# Environment
NODE_ENV=development

# Logging
LOG_FILE=logs/app.log
```

### Frontend (.env)
```
# API endpoint
REACT_APP_API_URL=http://localhost:5000/api
```

## Git Workflow

### Initial Commit
```bash
git add .
git commit -m "Initial commit: Complete Athlete Training Management System setup"
```

### Making Changes
```bash
# Create branch for feature
git checkout -b feature/athlete-export

# Make changes, then commit
git add .
git commit -m "feat: Add athlete export to PDF"

# Push to remote
git push origin feature/athlete-export
```

### View Commit History
```bash
git log --oneline
git log --graph --oneline --all
```

## Production Deployment

### Backend (Heroku)
```bash
# Install Heroku CLI
brew tap heroku/brew && brew install heroku

# Login
heroku login

# Create app
heroku create athlete-training-api

# Set environment variables
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set PORT=5000

# Deploy
git push heroku main

# View logs
heroku logs -t
```

### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# REACT_APP_API_URL=https://athlete-training-api.herokuapp.com/api
```

## Performance Tips

1. **Database Indexing**: Indexes are auto-created on startup
2. **Pagination**: Always use pagination for large datasets
3. **Caching**: Browser caches images and CSS
4. **Lazy Loading**: Components load on demand
5. **Minification**: Frontend auto-minified in production build

## Security Checklist

- [ ] Change MongoDB default password
- [ ] Use environment variables for sensitive data
- [ ] Enable HTTPS in production
- [ ] Set CORS properly for production domain
- [ ] Validate all user inputs
- [ ] Use strong JWT secrets (if adding auth)
- [ ] Regular security updates for dependencies
- [ ] Monitor error logs for attacks

## Testing & Quality

### Manual Testing Checklist
- [ ] Create athlete with valid data
- [ ] Create athlete with duplicate email (should fail)
- [ ] Log training session for athlete
- [ ] View analytics for athlete with data
- [ ] View analytics for athlete with no data
- [ ] Delete athlete (should also delete sessions)
- [ ] Test pagination
- [ ] Test recommendations with 30+ days of data

### Automated Testing (Future)
```bash
cd backend
npm test

cd frontend
npm test
```

## Useful Commands

```bash
# Backend
npm install                    # Install dependencies
npm start                     # Start server
npm run dev                   # Start with auto-reload
npm test                      # Run tests

# Frontend
npm install                   # Install dependencies
npm start                     # Start dev server
npm run build                 # Build for production
npm test                      # Run tests

# Git
git status                    # Check status
git log --oneline            # View history
git diff                      # View changes
git push                      # Push to remote
```

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review error logs in `backend/logs/app.log`
3. Check browser console for frontend errors
4. Verify database connection with `mongosh`

## Next Steps

1. ✅ Clone/extract project
2. ✅ Install dependencies
3. ✅ Configure MongoDB
4. ✅ Start backend server
5. ✅ Start frontend server
6. ✅ Create test athlete
7. ✅ Log training sessions
8. ✅ View analytics

Enjoy using Athlete Training Management System!
