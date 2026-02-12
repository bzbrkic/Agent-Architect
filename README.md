# AgentArchitect — scaffold

This repository contains a scaffold for the AgentArchitect web app.

Prerequisites
- Node.js (18+ recommended)
.NET 10 SDK

Frontend (React, Vite)
1. cd frontend
2. npm install
3. npm run dev

Backend (.NET 8)
1. cd backend
2. dotnet restore
3. dotnet run --project AgentArchitect.Api.csproj

The frontend expects the backend to run on the default Kestrel port. CORS is enabled for local development.

Next:
- Implement the recommendation business logic in the backend services.
- Wire the frontend form to call the backend API.
