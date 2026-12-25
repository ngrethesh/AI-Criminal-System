# CRIMENET — AI Criminal Intelligence System

A prototype investigation-workspace interface for organizing cases, exploring entity relationships, reviewing analytical signals, and exporting structured case and network data.

The application branding in the frontend is **CRIMENET Intelligence Platform**. The repository includes problem-analysis, requirements, and technology-stack documentation folders, a frontend application, a backend folder, and a Docker Compose configuration.

> **Project status:** Demonstration / prototype. The current frontend uses predefined sample data and simulated analysis interactions. It is not a validated criminal-investigation or law-enforcement decision system.

---

## Overview

CRIMENET presents a dashboard-style workspace for displaying investigation cases, monitored entities, relationships, risk labels, and review notes. It is intended as a software prototype for exploring how investigation information could be organized and examined in one interface.

The current UI is built around sample records. Treat all displayed names, locations, identifiers, risk labels, counts, timestamps, alerts, and analysis results as fictional demonstration content—not real people, events, intelligence, or evidence.

## Features in the current frontend

### Command dashboard
- Summary cards for cases, entities, relationships, and activity.
- Recent case and alert panels populated with sample values.
- Navigation to the main workspace sections.

### Case workspace
- View sample investigation cases and their status and risk labels.
- Search and filter the case list.
- Create a case in the current browser session.
- Open a case detail view.
- Export an individual case record as JSON or a text report.

### Entity explorer
- Browse sample people, organizations, phone numbers, and infrastructure entities.
- Search entities and filter by entity type.
- Open an entity detail view.

### Network analysis
- Explore a predefined relationship graph with nodes and connections.
- View risk labels on graph entities.
- Run the prototype's network-analysis interaction, which displays staged progress messages.
- Export the displayed graph structure as JSON.

### AI analysis interface
- View example analytical-signal cards for connection anomalies, centrality shifts, location correlations, and communication patterns.
- Trigger the demonstration analysis interaction.
- Review analyst notes reminding users to validate signals against independent evidence.

**Implementation note:** The current `frontend/src/App.jsx` contains predefined analysis examples. The Run Analysis interaction is driven by a UI timer; the reviewed component does not call an AI model or analysis API. Do not interpret the example confidence values or signals as computed findings.

### Reports and settings interfaces
- View a sample recent-reports table.
- Toggle prototype workspace settings for alerts, real-time graph updates, AI signals, and audit logging.

**Implementation note:** The reports table and report-summary figures are sample UI data. The reviewed reports-page controls do not establish that a production report-generation or audit service is connected. Settings toggles are held in frontend state and are not evidence of persistent system configuration.

---

## Technology

The frontend package manifest currently lists:

| Technology / package | Role |
|---|---|
| React 19 | UI components |
| Vite 8 | Frontend development server and build tool |
| JavaScript (ES modules) | Application logic |
| CSS | Interface styling |
| Lucide React | Icons |
| React Router DOM | Routing dependency |
| React Flow | Graph/workflow visualization dependency |
| Oxlint | Linting |

The repository's Docker Compose file defines a PostgreSQL 16 service with a persistent named volume. A PostgreSQL service configuration does not, by itself, mean that the frontend is connected to the database. Database/API integration should be verified before describing the project as a working full-stack application.

The backend folder is present. The reviewed backend `package.json` lists a `jspdf` dependency but does not define start, build, or development scripts. Add backend launch instructions after the backend entry point and runtime are confirmed.

---

## Repository structure

```text
AI-Criminal-System/
├── 01_Problem Analysis/     # Problem-analysis material
├── 02_Requirements/         # Requirements material
├── 03_Technology_Stack/     # Technology-stack documentation
├── backend/                 # Backend project folder
│   └── package.json
├── frontend/                # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── docker-compose.yml       # PostgreSQL 16 service configuration
```

---

## Run the frontend locally

### Prerequisites

- Git
- Node.js and npm

### 1. Clone the repository

```bash
git clone https://github.com/ngrethesh/AI-Criminal-System.git
cd AI-Criminal-System
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will print the local development URL in the terminal. Open that URL in your browser.

### 4. Create a production build

```bash
npm run build
```

### 5. Run the linter

```bash
npm run lint
```

### 6. Preview the production build

```bash
npm run preview
```

---

## Database and backend status

The root `docker-compose.yml` defines a PostgreSQL 16 container and a named volume for database storage. Before starting or deploying this service, update the Compose configuration to read the database password from an environment variable, create a local `.env` file that is not committed, and rotate any credential that has already been committed to the public repository.

The current repository snapshot should not be assumed to have a working frontend-to-backend-to-database flow. Confirm the backend entry point, API routes, database schema/migrations, and environment-variable requirements before documenting backend startup or production deployment steps.

---

## Current limitations

- The visible cases, entities, alerts, graph nodes, graph relationships, and analysis cards are predefined demonstration data.
- Case creation and workspace settings use frontend state; persistent storage is not demonstrated in the reviewed frontend component.
- The network-analysis control displays staged progress messages; it does not establish that a real graph-analysis algorithm is running.
- The AI Analysis page displays predefined sample signals. No external AI model or AI inference API is connected in the reviewed frontend component.
- Reports shown in the reports table are sample entries. Do not treat the table's counts, formats, or timestamps as operational records.
- Backend and PostgreSQL integration, authentication, authorization, audit logging, and production security controls require verification before real-world use.

---

## Responsible-use notice

This project is a software prototype and must not be used to identify, accuse, rank, monitor, or make decisions about real people. Risk labels, relationship graphs, and analytical examples in the current UI are fictional sample content. They are not evidence of wrongdoing or reliable predictions.

Any future real-world investigative use would require lawful authorization, validated data sources, documented methodology, security and privacy safeguards, bias evaluation, meaningful human review, and an appropriate legal and ethical assessment. An analytical signal must never be treated as proof of guilt.

Do not upload real personal information, sensitive case records, credentials, or confidential investigative data to this public repository.

---

## Roadmap ideas

- Define and document backend APIs and connect the frontend to them.
- Move case, entity, and relationship data into a properly designed database schema.
- Implement secure authentication and role-based authorization.
- Replace timed demo interactions with tested, explainable analysis services, if appropriate.
- Add validated report generation and export workflows.
- Add automated tests, input validation, logging, and deployment documentation.
- Add privacy, security, fairness, and human-review safeguards before considering any real-world use.

---

## Developer

**Rethesh Narayanagiri**  
GitHub: [@ngrethesh](https://github.com/ngrethesh)  
LinkedIn: [Rethesh Narayanagiri](https://www.linkedin.com/in/rethesh-narayanagiri/)

---

## License

No license file is currently visible at the repository root. Unless a license is added, the project should be treated as having no granted open-source reuse permissions.
