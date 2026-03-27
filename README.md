# Digital Carbon Footprint Tracker

A full-stack application to track and reduce your carbon footprint with daily challenges, leaderboards, and detailed reports.

## Features

- **User Authentication** - JWT-based secure login/registration
- **Activity Tracking** - Log daily activities (travel, electricity, food, shopping)
- **Carbon Calculation** - Automatic CO2 emission calculations
- **Daily Challenges** - Complete eco-friendly challenges
- **Leaderboard** - Compare your footprint with others
- **Weekly Reports** - Visualize your emission trends
- **Push Notifications** - Firebase Cloud Messaging support

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security + JWT
- Spring Data JPA
- H2 Database (in-memory)
- Firebase Admin SDK
- Maven

### Frontend
- React 18
- Vite
- Recharts (data visualization)
- Axios
- React Router DOM

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js 16+
- Maven 3.6+

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Run the application:
```bash
mvn spring-boot:run
```

Backend will start on `http://localhost:8081`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will start on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Activities
- `POST /api/activities` - Log activity
- `GET /api/footprint/today?userId={id}` - Get today's footprint
- `GET /api/footprint/weekly?userId={id}` - Get weekly footprint

### Challenges
- `GET /api/challenges?userId={id}` - Get all challenges
- `POST /api/challenges/complete` - Mark challenge complete

### Leaderboard
- `GET /api/leaderboard/top10` - Get top 10 users

## Database

H2 in-memory database with console available at:
`http://localhost:8081/h2-console`

- JDBC URL: `jdbc:h2:mem:carbon`
- Username: `sa`
- Password: (empty)

## Configuration

### Backend (application.properties)
- Server port: 8081
- JWT secret: Change `app.jwt.secret` for production
- Firebase: Set `app.firebase.serviceAccountPath` for notifications

### Frontend (api.js)
- API Base URL: `http://localhost:8081/api`
- Can be overridden with `VITE_API_URL` environment variable

## Default Data

The application comes with pre-configured emission factors:
- 2-wheeler travel: 0.074 kg CO2/km
- 4-wheeler travel: 0.192 kg CO2/km
- Electricity: 0.82 kg CO2/kWh
- Veg meal: 2.0 kg CO2/meal
- Non-veg meal: 6.0 kg CO2/meal
- Shopping: 5.0 kg CO2/unit

## Development

### Run Tests
```bash
cd backend
mvn test
```

### Build for Production
```bash
# Backend
cd backend
mvn clean package

# Frontend
cd frontend
npm run build
```

## License

MIT
