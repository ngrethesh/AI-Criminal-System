# System Architecture

## 1. Architecture Overview

The AI-Powered Criminal Network Analysis System is designed as a modular, secure, and scalable platform.

The system combines:

- Web application
- Backend services
- Relational database
- Graph database
- AI and machine learning services
- Evidence management
- Blockchain integrity services
- Authentication and authorization
- Security monitoring
- Reporting and analytics

The architecture separates presentation, application logic, data storage, analytical processing, and security responsibilities.

## 2. High-Level Architecture

The system follows a layered architecture.

```text
Users
  |
  v
Web Application
  |
  v
API Gateway / Backend
  |
  +-------------------+
  |                   |
  v                   v
Authentication      Application Services
  |                   |
  |          +--------+--------+
  |          |        |        |
  |          v        v        v
  |       Case      Entity   Evidence
  |       Service   Service  Service
  |          |        |        |
  |          +--------+--------+
  |                   |
  v                   v
Authorization      Data Processing
                       |
             +---------+---------+
             |                   |
             v                   v
       Relational DB        Graph Database
             |                   |
             |                   v
             |              Graph Analytics
             |                   |
             |                   v
             |               AI Services
             |                   |
             +---------+---------+
                       |
                       v
              Analytical Results
                       |
             +---------+---------+
             |                   |
             v                   v
        Dashboard            Reports
             
Evidence Integrity
       |
       v
Hash Generation
       |
       v
Blockchain Service
       |
       v
Blockchain Transaction
