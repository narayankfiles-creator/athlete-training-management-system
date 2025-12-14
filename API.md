# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Currently, no authentication is required. In production, JWT authentication should be implemented.

## Response Format

### Success Response (2xx)
```json
{
  "data": { ... },
  "_id": "...",
  "message": "Success message"
}
```

### Error Response (4xx, 5xx)
```json
{
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## Endpoints

### 1. ATHLETES

#### Create Athlete
```
POST /athletes
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "sport": "Cricket",
  "age": 25
}
```

**Response (201):**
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

**Validation:**
- name: Required, non-empty string
- email: Required, valid email format, unique
- sport: Required, non-empty string
- age: Required, integer between 1-120

**Error Cases:**
- 400: Validation error
- 409: Email already exists

---

#### Get All Athletes
```
GET /athletes?page=1&limit=10
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Response (200):**
```json
{
  "athletes": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "sport": "Cricket",
      "age": 25,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

---

#### Get Athlete by ID
```
GET /athletes/:id
```

**Path Parameters:**
- `id`: ObjectId of athlete

**Response (200):**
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

**Error Cases:**
- 400: Invalid athlete ID format
- 404: Athlete not found

---

#### Update Athlete
```
PUT /athletes/:id
```

**Request Body (all optional):**
```json
{
  "name": "John Doe Updated",
  "email": "newemail@example.com",
  "sport": "Football",
  "age": 26
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe Updated",
  "email": "newemail@example.com",
  "sport": "Football",
  "age": 26,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T11:30:00Z"
}
```

**Error Cases:**
- 400: Invalid athlete ID
- 404: Athlete not found
- 409: Email already in use

---

#### Delete Athlete
```
DELETE /athletes/:id
```

**Response (200):**
```json
{
  "message": "Athlete deleted successfully"
}
```

**Note:** Deleting an athlete also deletes all associated training sessions.

**Error Cases:**
- 400: Invalid athlete ID
- 404: Athlete not found

---

### 2. TRAINING SESSIONS

#### Log Training Session
```
POST /sessions
```

**Request Body:**
```json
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

**Activity Types:**
- running
- gym
- cricket nets
- swimming
- yoga
- cycling
- stretching

**Response (201):**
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

**Validation:**
- athlete_id: Required, valid ObjectId
- activity_type: Required, one of 7 types
- date: Required, ISO8601 format
- duration: Required, positive integer
- repetitions: Optional, integer
- scores: Optional, integer
- notes: Optional, string

**Error Cases:**
- 400: Validation error or invalid athlete ID
- 404: Athlete not found

---

#### Get All Sessions
```
GET /sessions?page=1&limit=20
```

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)

**Response (200):**
```json
{
  "sessions": [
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
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "pages": 8
  }
}
```

---

#### Get Sessions for Athlete
```
GET /sessions/athlete/:athlete_id?page=1&limit=20
```

**Path Parameters:**
- `athlete_id`: ObjectId of athlete

**Query Parameters:**
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20)

**Response (200):**
```json
{
  "sessions": [...],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 20,
    "pages": 2
  }
}
```

**Error Cases:**
- 400: Invalid athlete ID format

---

#### Update Session
```
PUT /sessions/:id
```

**Request Body (all optional):**
```json
{
  "activity_type": "gym",
  "date": "2024-01-15",
  "duration": 60,
  "repetitions": 10,
  "scores": 90,
  "notes": "Updated notes"
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "athlete_id": "507f1f77bcf86cd799439011",
  "activity_type": "gym",
  "date": "2024-01-15T00:00:00Z",
  "duration": 60,
  "repetitions": 10,
  "scores": 90,
  "notes": "Updated notes",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

**Error Cases:**
- 400: Invalid session ID
- 404: Session not found

---

#### Delete Session
```
DELETE /sessions/:id
```

**Response (200):**
```json
{
  "message": "Session deleted successfully"
}
```

**Error Cases:**
- 400: Invalid session ID
- 404: Session not found

---

### 3. ANALYTICS

#### Get Weekly Analytics
```
GET /analytics/athlete/:athlete_id/weekly
```

**Response (200):**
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

**Data Range:** Last 7 days

---

#### Get Monthly Analytics
```
GET /analytics/athlete/:athlete_id/monthly
```

**Response (200):**
```json
{
  "athlete_id": "507f1f77bcf86cd799439011",
  "period": "monthly",
  "totalTrainingTime": 1200,
  "totalSessions": 20,
  "averageSessionDuration": 60,
  "activityBreakdown": {
    "running": 10,
    "gym": 8,
    "yoga": 2
  },
  "sessions": [...]
}
```

**Data Range:** Last 30 days

---

#### Get Progress (3-Month)
```
GET /analytics/athlete/:athlete_id/progress
```

**Response (200):**
```json
{
  "athlete_id": "507f1f77bcf86cd799439011",
  "periodStats": [
    {
      "name": "Month 1 (Past 90-60 days)",
      "totalTime": 900,
      "sessionCount": 15,
      "avgSessionDuration": 60
    },
    {
      "name": "Month 2 (Past 60-30 days)",
      "totalTime": 1050,
      "sessionCount": 18,
      "avgSessionDuration": 58
    },
    {
      "name": "Month 3 (Past 30 days)",
      "totalTime": 1200,
      "sessionCount": 20,
      "avgSessionDuration": 60
    }
  ],
  "totalDataPoints": 53
}
```

**Data Range:** Last 90 days

---

#### Get System Overview
```
GET /analytics/system/overview
```

**Response (200):**
```json
{
  "totalAthletes": 10,
  "totalSessions": 150,
  "totalTrainingTime": 7500,
  "activityDistribution": {
    "running": 50,
    "gym": 40,
    "cricket nets": 30,
    "swimming": 20,
    "yoga": 10,
    "cycling": 0,
    "stretching": 0
  },
  "avgSessionsPerAthlete": 15
}
```

---

### 4. RECOMMENDATIONS

#### Get Recommendations
```
GET /recommendations/:athlete_id
```

**Response (200):**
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
    },
    {
      "basedOn": "gym",
      "frequency": 4,
      "suggestedActivities": ["yoga", "stretching"],
      "reason": "Combine strength training with flexibility and recovery exercises",
      "priority": "medium"
    }
  ]
}
```

**No sessions response (200):**
```json
{
  "athlete_id": "507f1f77bcf86cd799439011",
  "recommendations": [],
  "message": "No training data available. Start logging sessions to receive personalized recommendations."
}
```

**Data Range:** Last 30 days of activity

---

### 5. UTILITY ENDPOINTS

#### Health Check
```
GET /health
```

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

#### API Documentation
```
GET /docs
```

**Response (200):**
```json
{
  "message": "Athlete Training Management API",
  "version": "1.0.0",
  "endpoints": {
    "athletes": { ... },
    "sessions": { ... },
    "analytics": { ... },
    "recommendations": { ... }
  }
}
```

---

## HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Validation error or malformed request |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate email or constraint violation |
| 500 | Server Error | Unexpected server error |

---

## Rate Limiting
Currently not implemented. Add in production for security.

---

## Pagination

All list endpoints support pagination:

```
GET /athletes?page=2&limit=10
```

- `page`: Starting from 1 (default: 1)
- `limit`: Max 100 items per page (default: varies by endpoint)

Response includes:
```json
{
  "pagination": {
    "total": 25,
    "page": 2,
    "limit": 10,
    "pages": 3
  }
}
```

---

## Error Handling

### Validation Errors
```json
{
  "errors": [
    {
      "value": "invalid-email",
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### Resource Not Found
```json
{
  "message": "Athlete not found"
}
```

### Duplicate Entry
```json
{
  "message": "Athlete with this email already exists"
}
```

### Server Error
```json
{
  "message": "Server error"
}
```

---

## Data Types

### Athlete
- `_id`: ObjectId (MongoDB ID)
- `name`: String
- `email`: String (unique)
- `sport`: String
- `age`: Integer
- `createdAt`: ISO8601 DateTime
- `updatedAt`: ISO8601 DateTime

### Session
- `_id`: ObjectId (MongoDB ID)
- `athlete_id`: String (Athlete's MongoDB ID)
- `activity_type`: String (enum)
- `date`: ISO8601 DateTime
- `duration`: Integer (minutes)
- `repetitions`: Integer | null
- `scores`: Integer | null
- `notes`: String
- `createdAt`: ISO8601 DateTime

---

## Date Formats

All dates in requests should be ISO8601 format:
- Date only: `2024-01-15`
- DateTime: `2024-01-15T10:30:00Z`

Responses always return ISO8601 DateTime with Z suffix (UTC).

---

## Examples with cURL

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

### Get Athlete
```bash
curl http://localhost:5000/api/athletes/507f1f77bcf86cd799439011
```

### Log Session
```bash
curl -X POST http://localhost:5000/api/sessions \
  -H "Content-Type: application/json" \
  -d '{
    "athlete_id": "507f1f77bcf86cd799439011",
    "activity_type": "running",
    "date": "2024-01-15",
    "duration": 45,
    "scores": 85
  }'
```

### Get Analytics
```bash
curl http://localhost:5000/api/analytics/athlete/507f1f77bcf86cd799439011/weekly
```

### Get Recommendations
```bash
curl http://localhost:5000/api/recommendations/507f1f77bcf86cd799439011
```

---

## Versioning

Current API version: **1.0.0**

No backward-incompatible changes planned for v1.x.

---

## Changelog

### v1.0.0 (Initial Release)
- Athletes CRUD operations
- Training session logging
- Weekly/monthly/progress analytics
- System overview analytics
- AI-powered recommendations

---

## Support

For API questions or bugs, check the main README.md or contact the development team.
