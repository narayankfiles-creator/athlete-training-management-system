# Development Guide & Architecture

## Project Architecture

### Three-Tier Architecture

```
┌─────────────────────────────────────────┐
│         Frontend Layer (React)           │
│  - UI Components                         │
│  - Forms & Data Display                  │
│  - Client-side Validation                │
└──────────────────┬──────────────────────┘
                   │ HTTP/JSON
┌──────────────────▼──────────────────────┐
│      API Layer (Express.js)              │
│  - RESTful Endpoints                     │
│  - Request Validation                    │
│  - Business Logic                        │
│  - Error Handling                        │
└──────────────────┬──────────────────────┘
                   │ Driver
┌──────────────────▼──────────────────────┐
│      Data Layer (MongoDB)                │
│  - Collections                           │
│  - Indexes                               │
│  - Queries                               │
└─────────────────────────────────────────┘
```

## Component Architecture

### Backend Structure

```
server.js (Entry Point)
├── CORS Middleware
├── JSON Parser Middleware
├── Request Logger Middleware
│
├── Routes
│   ├── /api/athletes (athleteRoutes)
│   │   └── CRUD operations
│   ├── /api/sessions (sessionRoutes)
│   │   └── Training session management
│   ├── /api/analytics (analyticsRoutes)
│   │   └── Analytics calculations
│   └── /api/recommendations (recommendationRoutes)
│       └── Recommendation engine
│
├── Config
│   ├── database.js (MongoDB connection)
│   └── logger.js (Logging)
│
└── Error Handling & 404
```

### Frontend Structure

```
App.js (Main Component)
├── Navigation Bar
├── Tab Navigation
│
├── Dashboard Tab
│   └── Dashboard.js
│       ├── System Stats Cards
│       └── Activity Distribution
│
├── Register Athlete Tab
│   └── AthleteForm.js
│       ├── Name Input
│       ├── Email Input
│       ├── Sport Input
│       └── Age Input
│
├── Athletes Tab
│   ├── AthleteList.js
│   │   ├── Athletes Table
│   │   └── Pagination
│   ├── SessionHistory.js
│   │   ├── Sessions Table
│   │   └── Pagination
│   └── Analytics.js
│       ├── Weekly/Monthly/Progress Tabs
│       ├── Stats Cards
│       └── Charts
│
└── Log Session Tab
    └── SessionForm.js
        ├── Athlete Selection
        ├── Activity Type Selection
        ├── Date Input
        ├── Duration Input
        └── Additional Fields
```

## Database Schema Design

### Athletes Collection
```javascript
{
  _id: ObjectId,           // MongoDB auto-generated ID
  name: String,            // Athlete's full name
  email: String,           // Unique email
  sport: String,           // Primary sport
  age: Number,             // Age in years
  createdAt: Date,         // Timestamp
  updatedAt: Date          // Last update timestamp
}

// Indexes
db.athletes.createIndex({ email: 1 }, { unique: true })
```

### Training Sessions Collection
```javascript
{
  _id: ObjectId,           // MongoDB auto-generated ID
  athlete_id: String,      // Reference to athlete's _id
  activity_type: String,   // One of 7 predefined types
  date: Date,              // When the activity occurred
  duration: Number,        // Minutes
  repetitions: Number,     // Optional
  scores: Number,          // Optional performance score
  notes: String,           // Optional notes
  createdAt: Date          // When logged
}

// Indexes
db.training_sessions.createIndex({ athlete_id: 1 })
db.training_sessions.createIndex({ date: -1 })
```

## Code Patterns & Best Practices

### Backend Patterns

#### Middleware Pattern
```javascript
// Validation middleware
const validateAthlete = [
  body('name').trim().notEmpty(),
  body('email').isEmail(),
  // ...
];

// Usage
router.post('/', validateAthlete, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process request
});
```

#### Repository Pattern (Database Access)
```javascript
const athleteAPI = {
  getAll: async () => { /* ... */ },
  getById: async (id) => { /* ... */ },
  create: async (data) => { /* ... */ },
  update: async (id, data) => { /* ... */ },
  delete: async (id) => { /* ... */ }
};
```

#### Error Handling
```javascript
try {
  // Database operation
  const result = await db.collection('athletes').findOne({ _id });
  if (!result) {
    return res.status(404).json({ message: 'Not found' });
  }
  res.json(result);
} catch (error) {
  logger.error('Operation failed:', error.message);
  res.status(500).json({ message: 'Server error' });
}
```

### Frontend Patterns

#### Hooks Usage
```javascript
function Component() {
  const [state, setState] = useState(initialValue);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    fetchData();
  }, [dependencies]);
  
  return <JSX />;
}
```

#### API Service Layer
```javascript
// Separation of concerns
export const athleteAPI = {
  getAll: (page, limit) => 
    api.get('/athletes', { params: { page, limit } }),
  create: (data) => 
    api.post('/athletes', data)
};

// Usage in component
const response = await athleteAPI.getAll(1, 10);
```

#### Conditional Rendering
```javascript
if (loading) return <LoadingSpinner />;
if (error) return <ErrorAlert message={error} />;
return <DataDisplay data={data} />;
```

## Performance Considerations

### Database Optimization
1. **Indexing**: Created on frequently queried fields
   - `athletes.email` (unique)
   - `training_sessions.athlete_id`
   - `training_sessions.date`

2. **Query Optimization**: Use projections to fetch only needed fields
   ```javascript
   db.athletes.find({}, { name: 1, email: 1 })
   ```

3. **Pagination**: Never fetch all records
   ```javascript
   const skip = (page - 1) * limit;
   db.collection.find().skip(skip).limit(limit);
   ```

### Frontend Optimization
1. **Component Rerendering**: Use React.memo for expensive components
2. **Lazy Loading**: Load data on user interaction
3. **Caching**: Browser caches static assets
4. **Code Splitting**: Separate bundles for routes (future)

### API Optimization
1. **Connection Pooling**: MongoDB client handles pools
2. **Response Caching**: Frontend caches responses
3. **Compression**: Enable gzip in production
4. **Batching**: Group related operations

## Testing Strategy

### Backend Testing (TODO)
```javascript
// Example test structure
describe('Athletes API', () => {
  test('should create athlete with valid data', async () => {
    const response = await request(app)
      .post('/api/athletes')
      .send({
        name: 'Test Athlete',
        email: 'test@example.com',
        sport: 'Cricket',
        age: 25
      });
    expect(response.status).toBe(201);
  });
  
  test('should reject duplicate email', async () => {
    // First athlete created
    // Second athlete with same email
    // Should return 409
  });
});
```

### Frontend Testing (TODO)
```javascript
// Example test structure
import { render, screen, userEvent } from '@testing-library/react';
import AthleteForm from './AthleteForm';

test('should submit form with valid data', async () => {
  render(<AthleteForm />);
  
  userEvent.type(screen.getByLabelText(/name/i), 'John Doe');
  userEvent.type(screen.getByLabelText(/email/i), 'john@example.com');
  
  userEvent.click(screen.getByRole('button', { name: /save/i }));
  
  expect(mockAPI.create).toHaveBeenCalled();
});
```

## Security Implementation

### Input Validation
- Server-side validation using express-validator
- Client-side validation for UX
- Type checking on all inputs

### SQL/NoSQL Injection Prevention
- Using parameterized queries
- Validator sanitizes inputs
- No string concatenation in queries

### Error Handling
- Generic error messages to users
- Detailed logs for debugging
- No sensitive data in responses

### Future Enhancements
- JWT authentication
- Role-based access control
- Rate limiting
- HTTPS enforcement
- CORS restrictions

## Logging & Monitoring

### Backend Logging
```javascript
// Logs written to backend/logs/app.log
logger.info('User registered', email);
logger.error('Database error', error.message);
logger.warn('Invalid login attempt', ip);
```

### Frontend Error Handling
- Browser console logs
- User-facing error messages
- Error alerts for failed operations

### Production Monitoring (TODO)
- APM (Application Performance Monitoring)
- Error tracking (Sentry)
- Performance metrics (Datadog)
- Log aggregation (ELK Stack)

## Development Workflow

### Feature Development
```
1. Create feature branch
   git checkout -b feature/new-feature

2. Implement feature
   - Write code
   - Test locally
   - Handle errors

3. Commit changes
   git commit -m "feat: Add new feature"

4. Create pull request
   - Code review
   - Tests pass
   - No conflicts

5. Merge to main
   git merge feature/new-feature

6. Deploy
   Push to production
```

### Commit Message Convention
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
perf: Improve performance
test: Add tests
chore: Update dependencies
```

## Debugging Tips

### Backend Debugging
```javascript
// Add debugging logs
console.log('Processing athlete:', athleteId);

// Check MongoDB connection
mongosh
use athlete_training
db.athletes.find()

// Monitor server
npm run dev  // Auto-restarts on changes
```

### Frontend Debugging
```javascript
// React DevTools browser extension
// Check network tab for API calls
// Console logs for state changes
console.log('State updated:', state);

// Debug specific component
import { StrictMode } from 'react';
<StrictMode>
  <App />
</StrictMode>
```

## Common Issues & Solutions

### Issue: Slow Analytics Queries
**Solution**: Add indexes, optimize date queries

### Issue: Memory Leaks in React
**Solution**: Clean up in useEffect with cleanup function
```javascript
useEffect(() => {
  const subscription = api.subscribe();
  return () => subscription.unsubscribe();
}, []);
```

### Issue: Duplicate Data in MongoDB
**Solution**: Ensure unique constraints and atomic operations

### Issue: CORS Errors
**Solution**: Enable CORS in Express, configure properly

## Performance Benchmarks (Target)

| Operation | Target Time | Status |
|-----------|------------|--------|
| Create athlete | < 100ms | ✅ |
| Get athletes (page) | < 200ms | ✅ |
| Log session | < 150ms | ✅ |
| Get weekly analytics | < 300ms | ✅ |
| Get recommendations | < 250ms | ✅ |
| Page load | < 2s | ✅ |

## Scaling Considerations

### Horizontal Scaling
- Stateless Express servers behind load balancer
- MongoDB replica set for redundancy
- CDN for static assets
- Session storage in Redis

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Cache frequently accessed data
- Compress responses

## Future Improvements

### Short Term
- [ ] Add authentication
- [ ] Implement email verification
- [ ] Add password reset
- [ ] Create admin panel

### Medium Term
- [ ] Mobile app (React Native)
- [ ] Advanced analytics (ML predictions)
- [ ] Social features (sharing, competitions)
- [ ] Wearable integration

### Long Term
- [ ] Microservices architecture
- [ ] GraphQL API
- [ ] Real-time notifications
- [ ] Offline-first PWA

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Bootstrap Documentation](https://getbootstrap.com/)
- [RESTful API Best Practices](https://restfulapi.net/)

---

Last Updated: January 2024
