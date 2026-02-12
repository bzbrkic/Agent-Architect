# Agent Architect

A web application that provides architectural recommendations for building AI agents based on customer scenarios and requirements.

## Overview

Agent Architect helps teams determine the best approach for building AI agents by analyzing customer needs, technical constraints, and requirements. It provides build vs. buy recommendations, architecture outlines, and starter prompts for implementation.

## Features

- **Scenario Analysis**: Input detailed customer scenarios describing business needs and constraints
- **Smart Flags**: Enable analysis flags for specific requirements (M365 data, external APIs, governance, custom UI, orchestration)
- **Recommendations**: Get architecture recommendations, build vs. buy decisions, and lane suggestions
- **Decision Tracing**: View the signals and weights that influenced the recommendation
- **Starter Prompts**: Copy ready-to-use prompts for your platform of choice
- **Example Scenarios**: Load pre-built example scenarios to see the tool in action
- **Dark/Light Theme**: Toggle between themes for comfortable viewing
- **GitHub-Inspired UI**: Clean, professional interface

## Prerequisites

- **Node.js** (18+ recommended)
- **.NET 10 SDK** or higher
- **npm** (comes with Node.js)

## Quick Start

### Backend Setup

```powershell
cd backend
dotnet restore
dotnet run --project AgentArchitect.Api.csproj
```

The backend will start on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

## Running Both

You can run both services simultaneously using the VS Code task "Run All" or manually start both in separate terminals.

## Project Structure

```
Agent-Architect/
├── backend/                    # .NET API
│   ├── Controllers/           # API endpoints
│   ├── Services/              # Business logic
│   ├── Models/                # Data models
│   └── Program.cs            # Application setup
├── frontend/                   # React/Vite app
│   ├── src/
│   │   ├── App.jsx           # Main app component
│   │   ├── App.css           # Styling (GitHub theme)
│   │   └── components/       # React components
│   ├── index.html            # Entry point
│   └── vite.config.js        # Vite config
├── sample-scenarios/          # Example customer scenarios
│   ├── example1.md           # Sales Assistant example
│   └── example2.md           # HR Assistant example
└── README.md                  # This file
```

## Usage

1. **Start the application** using the quick start commands above
2. **Enter a customer scenario** describing their needs, constraints, and environment
3. **Enable relevant analysis flags** to refine the recommendation
4. **Click "Analyze"** to get recommendations
5. **Review results** including architecture outline and decision traces
6. **Copy the starter prompt** to use in your preferred agent platform

### Example Scenarios

Use the "Load example..." dropdown to quickly populate scenarios:
- **Example 1**: Sales Assistant with Outlook + Teams integration
- **Example 2**: HR Assistant with SharePoint document-based Q&A

## API Endpoints

### POST /api/recommendation

Analyzes a customer scenario and returns recommendations.

**Request:**
```json
{
  "scenarioText": "Customer description...",
  "usesM365Data": true,
  "requiresExternalTools": false,
  "requiresGovernance": true,
  "requiresCustomUI": false,
  "requiresOrchestration": false
}
```

**Response:**
```json
{
  "buildOrBuy": "Build",
  "recommendedLane": "Copilot Studio",
  "mcpRecommended": false,
  "rationale": ["reason 1", "reason 2"],
  "decisionTrace": [{"name": "signal", "weight": 0.8}],
  "architecture": ["component 1", "component 2"],
  "starterPrompt": "Prompt template..."
}
```

## Development

### Frontend Technologies
- React 18
- Vite (build tool)
- CSS with CSS custom properties for theming

### Backend Technologies
- .NET 10
- ASP.NET Core Web API
- CORS enabled for local development

### Styling
The frontend uses a GitHub-inspired design system with light and dark themes, accessible components, and responsive layouts.

## Configuration

### Environment Variables

**Frontend** (`frontend/.env`):
```
VITE_API_BASE_URL=http://localhost:5000
```

**Backend** (`backend/appsettings.json`):
CORS is configured to allow requests from `http://localhost:3000`

## License

This project is provided as-is for internal use.

## Git Configuration

Author: Boris Brkic (bzbrkic@gmail.com)

