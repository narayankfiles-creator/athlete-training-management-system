# Quick Reference Guide

## Getting Started in 3 Steps

### 1️⃣ Install & Configure

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Ensure MongoDB is running on localhost:27017
npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

### 2️⃣ Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: http://localhost:5000/api/docs
- **Health Check**: http://localhost:5000/api/health

### 3️⃣ Start Using

1. Go to "Register Athlete" tab
2. Create a test athlete
3. Go to "Log Session" tab
4. Log some training sessions
5. Go to "Athletes" tab to view analytics
6. Check "Dashboard" for system overview

---

## Command Reference

### Backend Commands
```bash
npm install        # Install dependencies
npm start         # Start production server
npm run dev       # Start with auto-reload
npm test          # Run tests (when implemented)
```

### Frontend Commands
```bash
npm install       # Install dependencies
npm start         # Start development server
npm run build     # Build for production
npm test          # Run tests (when implemented)
```

### Git Commands
```bash
git status        # Check status
git log --oneline # View commit history
git diff          # View changes
git add .         # Stage all changes
git commit -m "message" # Create commit
git push          # Push to remote
```

### MongoDB Commands
```bash
mongosh           # Connect to MongoDB
use athlete_training
db.athletes.find()
db.training_sessions.find()
db.athletes.countDocuments()
```

---

## API Quick Reference

### Create Athlete
```bash
curl -X POST http://localhost:5000/api/athletes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "sport": "Cricket",
    "age": 25
  }'
```

### Log Session
```bash
curl -X POST http://localhost:5000/api/sessions \
  -H "Content-Type: application/json" \
  -d '{
    "athlete_id": "ATHLETE_ID",
    "activity_type": "running",
    "date": "2024-01-15",
    "duration": 45,
    "scores": 85
  }'
```

### Get Analytics
```bash
curl http://localhost:5000/api/analytics/athlete/ATHLETE_ID/weekly
curl http://localhost:5000/api/analytics/athlete/ATHLETE_ID/monthly
```

### Get Recommendations
```bash
curl http://localhost:5000/api/recommendations/ATHLETE_ID
```

---

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/athlete_training
PORT=5000
NODE_ENV=development
LOG_FILE=logs/app.log
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## File Structure Quick Map

| Path | Purpose |
|------|---------|
| `README.md` | Main documentation |
| `SETUP.md` | Installation guide |
| `API.md` | API reference |
| `DEVELOPMENT.md` | Architecture & development |
| `SUBMISSION.md` | Project summary |
| `backend/server.js` | Express server entry |
| `backend/routes/*` | API endpoints |
| `backend/config/*` | Database & logging |
| `frontend/src/App.js` | Main React component |
| `frontend/src/components/*` | UI components |
| `frontend/src/services/api.js` | API client |
| `frontend/src/styles/*` | CSS styling |

---

## Components Overview

### Backend Routes
- **athletes.js**: Create, read, update, delete athletes
- **sessions.js**: Log and manage training sessions
- **analytics.js**: Weekly, monthly, progress statistics
- **recommendations.js**: AI-powered recommendations

### Frontend Components
- **AthleteForm**: Register new athletes
- **AthleteList**: Display all athletes
- **SessionForm**: Log training sessions
- **SessionHistory**: View athlete's sessions
- **Analytics**: Display performance metrics & charts
- **Dashboard**: System-wide statistics

---

## Troubleshooting Quick Fixes

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod
# Or check it's running
mongosh
```

### Port Already in Use (5000)
```powershell
# Find process
netstat -ano | findstr :5000
# Kill it
taskkill /PID <PID> /F
```

### Module Not Found
```bash
npm install --legacy-peer-deps
```

### CORS Error
- Backend must have `cors()` middleware (already added)
- Check frontend API URL in axios calls

---

## Database Quick Commands

```javascript
// Connect to MongoDB
mongosh
use athlete_training

// View data
db.athletes.find().pretty()
db.training_sessions.find().pretty()

// Count documents
db.athletes.countDocuments()

// Delete all (careful!)
db.athletes.deleteMany({})

// Find specific athlete
db.athletes.findOne({ email: "john@example.com" })
```

---

## Testing Checklist

- [ ] Create athlete with valid data
- [ ] Attempt duplicate email (should fail)
- [ ] Log training session
- [ ] View athlete list
- [ ] View session history
- [ ] Check weekly analytics
- [ ] Check monthly analytics
- [ ] View 3-month progress
- [ ] Get recommendations
- [ ] Test pagination
- [ ] Delete athlete (check cascade)
- [ ] Test on mobile/tablet

---

## Key Features Summary

✅ Athlete Management (CRUD)  
✅ Training Session Logging  
✅ Weekly Analytics  
✅ Monthly Analytics  
✅ 3-Month Progress Tracking  
✅ System Overview Dashboard  
✅ AI Recommendations  
✅ Responsive Design  
✅ Input Validation  
✅ Error Handling  

---

## Documentation Index

| Document | Purpose | Link |
|----------|---------|------|
| README.md | Overview & features | `./README.md` |
| SETUP.md | Installation guide | `./SETUP.md` |
| API.md | API reference | `./API.md` |
| DEVELOPMENT.md | Architecture & dev | `./DEVELOPMENT.md` |
| SUBMISSION.md | Project summary | `./SUBMISSION.md` |

---

## Technology Versions

- Node.js: 14+
- Express.js: 4.18+
- MongoDB: 6.0+
- React: 18.2+
- Bootstrap: 5.3+
- Chart.js: 4.4+
- Axios: 1.6+

---

## Performance Tips

1. **Database**: Queries are indexed for speed
2. **Pagination**: Load data in pages (10 athletes, 20 sessions)
3. **Frontend**: Components load on demand
4. **Caching**: Browser caches CSS/JS files

---

## Security Features

✅ Input validation (express-validator)  
✅ MongoDB injection prevention  
✅ Unique email constraint  
✅ CORS enabled  
✅ Environment variables for secrets  
✅ Error handling (no stack traces to users)  
✅ Proper HTTP status codes  

---

## Git Workflow

```bash
# Clone or navigate to project
cd athlete-training-system

# Make changes to code
# Then commit them

git add .
git commit -m "feat: Add new feature"

# View history
git log --oneline
```

---

## Common Task Quick Commands

### Reset Database
```bash
# Delete and recreate
# MongoDB auto-creates collections on first insert
```

### View API Docs
```
http://localhost:5000/api/docs
```

### Check Server Health
```
http://localhost:5000/api/health
```

### Build Frontend
```bash
cd frontend
npm run build
```

### View Server Logs
```bash
cat backend/logs/app.log
```

---

## Next Steps

1. ✅ Read README.md for overview
2. ✅ Follow SETUP.md for installation
3. ✅ Create test athletes
4. ✅ Log training sessions
5. ✅ View analytics & recommendations
6. ✅ Explore the codebase
7. ✅ Review API documentation

---

## Need Help?

1. **Installation Issues**: Check SETUP.md
2. **API Questions**: Check API.md
3. **Architecture**: Check DEVELOPMENT.md
4. **MongoDB Issues**: Run `mongosh` and check databases
5. **React Issues**: Check browser console for errors
6. **Express Issues**: Check backend logs (`backend/logs/app.log`)

---

## Project Statistics

- **Total Files**: 35+
- **Backend Code**: ~600 lines
- **Frontend Code**: ~1,300 lines
- **Documentation**: ~3,000 lines
- **Git Commits**: 4 (clean history)
- **API Endpoints**: 20+
- **React Components**: 6
- **Database Collections**: 2

---

## Support Resources

- Express.js Docs: https://expressjs.com/
- MongoDB Docs: https://docs.mongodb.com/
- React Docs: https://react.dev/
- Bootstrap Docs: https://getbootstrap.com/
- Chart.js Docs: https://www.chartjs.org/

---

**Last Updated**: January 2024  
**Project Status**: ✅ Complete & Ready  
**Developer**: Narayan Kshirsagar
