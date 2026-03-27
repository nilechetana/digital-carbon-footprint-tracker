# Backend (Spring Boot)

Run the backend (development, uses H2 in-memory DB):

```powershell
cd backend
mvn spring-boot:run
```

API endpoints:
- POST /api/activities  (body: userId, category, amount)
- GET /api/footprint/today?userId=1
