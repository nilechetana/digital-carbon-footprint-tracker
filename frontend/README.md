# Frontend - Carbon Tracker

React-based frontend for the Digital Carbon Footprint Tracker.

## Setup

```bash
npm install
npm run dev
```

## Features

- Modern UI with gradient backgrounds
- Interactive charts (Line & Pie charts)
- Real-time activity logging
- Challenge completion tracking
- Leaderboard visualization
- Weekly/monthly reports

## API Integration

All API calls go through `src/services/api.js` which:
- Adds JWT token to requests automatically
- Points to backend at `http://localhost:8081/api`
- Handles authentication headers

## Components

- **Login/Register** - Authentication forms
- **Dashboard** - Main overview with stats and charts
- **Challenges** - Daily eco-challenges
- **Leaderboard** - User rankings
- **Reports** - Weekly emission trends

## Build

```bash
npm run build
```

Output will be in `dist/` directory.
