# QuickBite Food Ordering System

ITUE301 Advanced Web Development Frameworks — Set A

## Tech Stack
- Frontend: React + Vite + React Router + Axios
- Backend: Express.js + Mongoose
- Database: MongoDB

## Project Structure
```text
quickbite-exam/
├── frontend/
└── backend/
```

## 1. Backend Setup
```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and configure MongoDB:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/quickbite
```

Start:
```bash
npm start
```

The backend runs on `http://localhost:5000`.

## 2. Frontend Setup
In another terminal:
```bash
cd frontend
npm install
npm run dev
```

The frontend normally runs on `http://localhost:5173`.

## Demo login
Use any email and password on the login form. The backend issues a simple demo Bearer token for the supplied email.

## API Endpoints
- POST `/api/v1/auth/login`
- GET `/api/v1/restaurants`
- POST `/api/v1/orders`
- GET `/api/v1/orders`
- PATCH `/api/v1/orders/:id/status`

## Postman Collection
Import `QuickBite_Postman_Collection.json` into Postman or Thunder Client:
1. Run `POST Customer Login` (auto-saves `authToken`).
2. Run `GET All Restaurants` (auto-saves `restaurantId`).
3. Run `POST Create Order` (takes screenshot for report, returns `201 Created`).
4. Run `GET Customer Orders` and `PATCH Update Order Status`.

## Notes
- `.env` is intentionally excluded from Git.
- `.env.example` is included.
- The Admin Panel is lazy-loaded with `React.lazy` and `Suspense`.
- The Order page is protected through `ProtectedRoute`.
