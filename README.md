# Athlete Training Management System

A full-stack web application to manage athletes and their training sessions with performance analytics and AI-powered recommendations.

## Features

### Core Functionality
- ✅ **Athlete Management**: Register, update, and delete athletes
- ✅ **Training Session Logging**: Log detailed training sessions with multiple activity types
- ✅ **Performance Analytics**: Weekly, monthly, and 3-month progress tracking
- ✅ **System Dashboard**: Overview of all athletes and training data
- ✅ **Training Recommendations**: AI-powered suggestions based on logged activities

### Activity Types Supported
- Running
- Gym/Strength Training
- Cricket Nets
- Swimming
- Yoga
- Cycling
- Stretching

### Analytics Provided
- **Weekly Analytics**: Total training time, session count, most frequent activity
- **Monthly Analytics**: Total time, session count, average session duration
- **Progress Tracking**: 3-month comparison with trends
- **System Overview**: Total athletes, sessions, and activity distribution
- **Personalized Recommendations**: Based on training patterns and activity frequency

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Validation**: Express Validator
- **Logging**: Custom file-based logging

### Frontend
- **Framework**: React 18
- **UI Library**: Bootstrap 5
- **Charts**: Chart.js with React wrapper
- **HTTP Client**: Axios
- **Styling**: Custom CSS with Bootstrap

## Project Structure

```
athlete-training-system/
├── backend/
│   ├── config/
│   │   ├── database.js       # MongoDB connection setup
│   │   └── logger.js         # Logging utility
│   ├── routes/
│   │   ├── athletes.js       # Athlete CRUD endpoints
│   │   ├── sessions.js       # Training session endpoints
│   │   ├── analytics.js      # Analytics endpoints
│   │   └── recommendations.js# Recommendation engine
│   ├── server.js             # Express server setup
│   ├── package.json          # Backend dependencies
│   └── .env.example          # Environment variables template
├── frontend/
│   ├── public/
│   │   └── index.html        # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── AthleteForm.js
│   │   │   ├── AthleteList.js
│   │   │   ├── SessionForm.js
│   │   │   ├── SessionHistory.js
│   │   │   ├── Analytics.js
│   │   │   └── Dashboard.js
│   │   ├── services/
│   │   │   └── api.js        # API service layer
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── AthleteForm.css
│   │   │   ├── SessionForm.css
│   │   │   ├── AthleteList.css
│   │   │   ├── SessionHistory.css
│   │   │   ├── Analytics.css
│   │   │   └── Dashboard.css
│   │   ├── App.js            # Main React component
│   │   └── index.js          # React entry point
│   ├── package.json          # Frontend dependencies
│   └── .gitignore
└── README.md                 # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure MongoDB connection in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/athlete_training
PORT=5000
NODE_ENV=development
LOG_FILE=logs/app.log
```

5. Start the backend server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Athlete Endpoints
- `POST /athletes` - Create new athlete
- `GET /athletes` - Get all athletes (paginated)
- `GET /athletes/:id` - Get athlete by ID
- `PUT /athletes/:id` - Update athlete
- `DELETE /athletes/:id` - Delete athlete

### Training Session Endpoints
- `POST /sessions` - Log training session
- `GET /sessions` - Get all sessions (paginated)
- `GET /sessions/athlete/:athlete_id` - Get sessions for specific athlete
- `PUT /sessions/:id` - Update session
- `DELETE /sessions/:id` - Delete session

### Analytics Endpoints
- `GET /analytics/athlete/:athlete_id/weekly` - Weekly analytics
- `GET /analytics/athlete/:athlete_id/monthly` - Monthly analytics
- `GET /analytics/athlete/:athlete_id/progress` - 3-month progress
- `GET /analytics/system/overview` - System-wide analytics

### Recommendation Endpoints
- `GET /recommendations/:athlete_id` - Get recommendations for athlete

## API Request/Response Examples

### Create Athlete
**Request:**
```json
POST /api/athletes
{
  "name": "John Doe",
  "email": "john@example.com",
  "sport": "Cricket",
  "age": 25
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "sport": "Cricket",
  "age": 25,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Log Training Session
**Request:**
```json
POST /api/sessions
{
  "athlete_id": "507f1f77bcf86cd799439011",
  "activity_type": "running",
  "date": "2024-01-15",
  "duration": 45,
  "repetitions": null,
  "scores": 85,
  "notes": "Morning run at park"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "athlete_id": "507f1f77bcf86cd799439011",
  "activity_type": "running",
  "date": "2024-01-15T00:00:00Z",
  "duration": 45,
  "repetitions": null,
  "scores": 85,
  "notes": "Morning run at park",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Get Weekly Analytics
**Request:**
```
GET /api/analytics/athlete/507f1f77bcf86cd799439011/weekly
```

**Response:**
```json
{
  "athlete_id": "507f1f77bcf86cd799439011",
  "period": "weekly",
  "totalTrainingTime": 285,
  "totalSessions": 5,
  "activityBreakdown": {
    "running": 3,
    "gym": 2
  },
  "mostFrequentActivity": "running",
  "sessions": [...]
}
```

### Get Recommendations
**Request:**
```
GET /api/recommendations/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "athlete_id": "507f1f77bcf86cd799439011",
  "totalSessions": 10,
  "activitySummary": {
    "running": 6,
    "gym": 4
  },
  "recommendations": [
    {
      "basedOn": "running",
      "frequency": 6,
      "suggestedActivities": ["stretching", "yoga"],
      "reason": "After running, stretching and yoga help with recovery and flexibility",
      "priority": "high"
    }
  ]
}
```

## Database Schema

### Athletes Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  sport: String (required),
  age: Number (required),
  createdAt: Date,
  updatedAt: Date
}
```

### Training Sessions Collection
```javascript
{
  _id: ObjectId,
  athlete_id: String (required),
  activity_type: String (required),
  date: Date (required),
  duration: Number (required, in minutes),
  repetitions: Number (optional),
  scores: Number (optional),
  notes: String (optional),
  createdAt: Date
}
```

## Design Decisions

### 1. Technology Choice
- **Node.js/Express**: Lightweight, event-driven, perfect for RESTful APIs
- **MongoDB**: Flexible schema allows easy updates, good for analytics data
- **React**: Component-based architecture makes UI scalable and maintainable
- **Bootstrap**: Quick responsive design without heavy customization

### 2. Database Indexing
- Unique index on `athletes.email` for email uniqueness
- Index on `training_sessions.athlete_id` for fast athlete lookups
- Index on `training_sessions.date` for time-based queries

### 3. Analytics Calculation
- Weekly/monthly data calculated on-the-fly from database queries
- No pre-aggregated collections to keep data consistent
- Efficient filtering with MongoDB date queries

### 4. Recommendation Engine
- Based on activity frequency in past 30 days
- Suggests complementary activities to reduce injury risk
- Alerts users if doing same activity > 50% of time

### 5. Error Handling
- Validation at both API and frontend levels
- Unique constraint on athlete email
- Comprehensive error messages for debugging

## Performance Optimizations

1. **Database Indexes**: Speed up common queries
2. **Pagination**: Prevent loading excessive data
3. **Lazy Loading**: Components load data only when needed
4. **Client-side Caching**: Reduce redundant API calls
5. **Input Validation**: Prevent invalid data from reaching database

## Security Considerations

1. **Input Validation**: Express validator sanitizes all inputs
2. **MongoDB Injection Prevention**: Using parameterized queries
3. **CORS Enabled**: Allows frontend to communicate with backend
4. **Environment Variables**: Sensitive data in .env files
5. **Error Messages**: Generic error messages to prevent information leakage

## Future Enhancements

1. **User Authentication**: Add login/logout with JWT
2. **Role-Based Access**: Admin vs athlete views
3. **Data Export**: Export analytics to PDF/Excel
4. **Real-time Notifications**: WebSocket for live updates
5. **Mobile App**: Native iOS/Android applications
6. **Advanced Analytics**: Machine learning for injury prediction
7. **Social Features**: Athlete leaderboards and challenges
8. **Integration**: Wearable device data integration

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- Verify network access if using MongoDB Atlas

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

### API Not Responding
- Check if backend server is running
- Verify CORS is enabled
- Check browser console for errors

### Missing Data in Charts
- Ensure at least one training session is logged
- Check date format in session creation
- Verify athlete exists before logging sessions

## Assumptions Made

1. **Email Uniqueness**: Athletes have unique email addresses
2. **Activity Types**: Fixed list of 7 activity types as specified
3. **Time Zone**: All times stored in UTC
4. **Pagination**: Default 10 items per page for athletes, 20 for sessions
5. **Analytics Period**: Weekly = last 7 days, Monthly = last 30 days
6. **Recommendations**: Based on past 30 days of data only

## Testing

Run backend tests:
```bash
cd backend
npm test
```

Run frontend tests:
```bash
cd frontend
npm test
```

## Deployment

### Backend (Heroku)
```bash
cd backend
heroku create app-name
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy build/ folder to Vercel/Netlify
```

## Support & Contact

For questions or issues, please reach out to the development team.

## License

MIT License - see LICENSE file for details

## Author

Narayan Kshirsagar
