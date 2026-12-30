

# Sweety – Blood Glucose Tracker

Sweety is a blood glucose tracking application that helps users record and keep track of their daily glucose readings. I built this project to make it easier to manage readings, check previous records, and understand glucose trends through a simple dashboard.

## Screenshots

### Dashboard
![alt text](image-2.png)

### Add Reading
![alt text](image-3.png)

### Reading History
![alt text](image-5.png)

### Reports
![alt text](image-4.png)

### Login
![alt text](image.png)

### Signup
![alt text](image-1.png)

## Features

- User registration and login.
- Protected pages for authenticated users.
- Add, update, and delete glucose readings.
- View previous readings in one place.
- Check glucose trends through charts.
- Dashboard with reading statistics.
- Input validation for glucose readings.
- Responsive interface for different screen sizes.

## Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts
- Lucide React

**Backend**
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- REST APIs

## Project Structure

```text
sweety-blood-glucose-tracker/
├── client/
│   └── sweety/
│       ├── public/
│       └── src/
├── database/
│   ├── schema.sql
│   └── seed.sql
└── server/
    └── src/
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/adityayadav176/sweety-blood-glucose-tracker.git
cd sweety-blood-glucose-tracker
```

### Frontend Setup

```bash
cd client/sweety
npm install
npm run dev
```

 ```Frontend ENV
VITE_API_URL="http://localhost:8000/api/v1"
```

### Backend Setup

```bash
cd server
npm install
```

``` Backend ENV
PORT=8000
CORS_ORIGIN=["http://localhost:5173", "http://localhost:5174"]
DB_NAME="sweety_db"
DB_PASSWORD="your_db_password"
DB_HOST="localhost"
DB_PORT="5432"
DB_USER="postgres"
ACCESS_TOKEN_SECRET=your_access_token
REFRESH_TOKEN_SECRET=your_refresh_token
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=30d
NODE_ENV="development"
```

## Design Credits

I used these tools during the design process:

- [Lovable](https://lovable.dev/) – for initial design exploration.
- [Google Stitch](https://stitch.withgoogle.com/) – for UI design inspiration.

## Author

**Aditya Yadav**

- GitHub: [@adityayadav176](https://github.com/adityayadav176)
- Project: [Sweety – Blood Glucose Tracker](https://github.com/adityayadav176/sweety-blood-glucose-tracker)

---

Thanks for checking out Sweety! If you find the project useful, feel free to give the repository a star.

