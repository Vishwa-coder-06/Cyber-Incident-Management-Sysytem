# SecureOps — AI-Enabled Cyber Incident Management System

> A full-stack, AI-assisted cybersecurity incident management platform for reporting, analyzing, assigning, investigating, resolving, and learning from cyber incidents.

---

## 📌 About the Project

Cybersecurity teams often manage incidents using spreadsheets, disconnected tools, and manual analysis. This can cause delayed incident triage, inconsistent classification, difficulty tracking ownership, loss of knowledge from previous incidents, repeated vulnerabilities, and limited visibility into incident response performance.

**SecureOps** provides a centralized platform for managing the complete cybersecurity incident lifecycle.

The system combines **full-stack development, microservices, cybersecurity, artificial intelligence, and machine learning** into a single incident management platform.

### Core Workflow

```text
Report
   ↓
AI Analysis
   ↓
Manager Assignment
   ↓
Analyst Investigation
   ↓
Resolution
   ↓
Knowledge Base / AI Training
```

The system is designed with an **on-premise-oriented architecture**, minimizing dependency on external cloud infrastructure.

---

# ✨ Key Features

## 🔐 Authentication & Role-Based Access Control

SecureOps provides JWT-based authentication and role-based authorization.

### Reporter

- Report cybersecurity incidents
- View submitted incidents
- Track incident status
- View notifications
- Manage profile

### Manager

- View incident queue
- Review reported incidents
- Assign incidents to analysts
- Monitor analyst workload
- Track incident progress

### Analyst

- View assigned incidents
- Investigate incidents
- Add investigation notes
- Record investigation actions
- Identify root cause
- Add resolution steps
- Set final classification
- Set final severity
- Record lessons learned
- Resolve incidents

### Administrator

- Manage users
- Manage Knowledge Base
- Review audit information
- Review AI training candidates
- Approve training data
- Trigger model retraining
- View system reports

---

# 🚨 Incident Management

Users can submit structured cybersecurity incidents containing information such as:

- Incident description
- Affected system
- Severity
- Evidence
- Timeline
- Incident details

The platform tracks the incident throughout its lifecycle.

```text
Reported
   ↓
AI Analysis
   ↓
Manager Assignment
   ↓
Analyst Investigation
   ↓
Resolution
```

---

# 🤖 AI / Machine Learning

SecureOps integrates a dedicated Python ML service with the Spring Boot microservices.

The ML system provides:

- Attack-type classification
- AI-assisted severity determination
- Historical incident similarity
- Response/playbook recommendation
- Controlled model retraining

### Attack Categories

The ML service supports categories such as:

- DDoS
- Insider Threat
- Lateral Movement
- Phishing
- Ransomware

### ML Techniques

- TF-IDF
- Support Vector Classifier (SVC)
- Cosine Similarity
- Rule-based severity engine

---

# 🧠 Historical Incident Similarity

New incidents can be compared with previously resolved incidents.

```text
New Incident
     ↓
TF-IDF Representation
     ↓
Cosine Similarity
     ↓
Similar Historical Incidents
     ↓
Useful Previous Knowledge
```

This allows previous incident investigations and resolutions to contribute to the analysis of new incidents.

---

# 📚 Knowledge Base

Resolved incidents can be converted into reusable Knowledge Base articles.

A Knowledge Base article can contain:

- Incident overview
- Root cause
- Resolution steps
- Final attack classification
- Severity
- Lessons learned
- Related response playbook

This helps preserve knowledge from previously resolved incidents.

---

# 🧪 Controlled AI Training

Resolved incidents can be staged as AI training candidates.

The administrator reviews and approves training data before retraining the model.

```text
Resolved Incident
       ↓
Training Candidate
       ↓
Admin Review
       ↓
Approval
       ↓
Model Retraining
       ↓
Timestamped Model Backup
       ↓
Active Model Reload
```

This provides controlled improvement of the ML model using validated incident data.

---

# 📝 Audit Logging

Important system activities are recorded through the Audit Service.

Examples include:

```text
INCIDENT_SUBMITTED
INCIDENT_ASSIGNED
INVESTIGATION_NOTE_ADDED
INVESTIGATION_ACTION
INCIDENT_RESOLVED
KB_CONVERTED
AI_TRAINING_STAGED
AI_TRAINING_APPROVED
MODEL_RETRAINED
```

This provides an auditable history of important incident-management activities.

---

# 📊 Dashboard & Reporting

The platform provides management-level visibility into:

- Incident statistics
- Incident trends
- Team workload
- Response activity
- Audit activity
- Recurring incident patterns

The system can support metrics such as:

- Mean Time to Detect (MTTD)
- Mean Time to Resolve (MTTR)
- Incident distribution
- Analyst workload
- Recurring incident patterns

---

# 🏗️ System Architecture

```text
                    ┌────────────────────┐
                    │   React Frontend   │
                    │ React + Vite + MUI │
                    └──────────┬─────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │   API Gateway      │
                    │      :8080         │
                    └──────────┬─────────┘
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
          ▼                    ▼                    ▼
   ┌─────────────┐      ┌─────────────┐      ┌──────────────┐
   │ User :8081  │      │Incident:8082│      │Assignment:8083│
   └─────────────┘      └─────────────┘      └──────────────┘
          │                    │                    │
          └────────────────────┼────────────────────┘
                               │
                ┌──────────────┼──────────────┐
                │              │              │
                ▼              ▼              ▼
         ┌────────────┐ ┌────────────┐ ┌────────────┐
         │Knowledge   │ │ AI Service │ │Audit       │
         │ :8085      │ │ :8086      │ │ :8087      │
         └────────────┘ └─────┬──────┘ └────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │ Python ML Service│
                    │ Flask :5000      │
                    └──────────────────┘

                 ┌─────────────────────┐
                 │    Data Layer       │
                 │ Oracle + MongoDB    │
                 └─────────────────────┘
```

---

# 🧩 Microservices

| Service | Port | Responsibility |
|---|---:|---|
| API Gateway | 8080 | API routing and security |
| Discovery Service | 8761 | Eureka service discovery |
| User Service | 8081 | Authentication and user management |
| Incident Service | 8082 | Incident lifecycle |
| Assignment Service | 8083 | Assignment and workload |
| Notification Service | 8084 | Notifications |
| Knowledge Service | 8085 | Knowledge Base and playbooks |
| AI Service | 8086 | AI integration |
| Audit Service | 8087 | Audit logging |
| ML Service | 5000 | ML prediction and retraining |

---

# 🛠️ Technology Stack

## Frontend

- React
- Vite
- JavaScript
- Material UI
- React Router
- Axios
- React Hook Form
- Yup
- React Hot Toast
- Chart.js
- MUI X Data Grid

## Backend

- Java 17
- Spring Boot 3.5.3
- Spring Cloud
- Spring Security
- Spring Data JPA
- JWT
- Spring Cloud Gateway
- Eureka Service Discovery

## Database

- Oracle Database
- MongoDB

## AI / ML

- Python
- Flask
- scikit-learn
- TF-IDF
- SVC
- Cosine Similarity

## Development

- Git
- GitHub
- VS Code
- IntelliJ IDEA / Eclipse
- Oracle SQL Developer
- Postman

---

# 🔄 Complete Incident Lifecycle

```text
┌───────────────┐
│    Reporter   │
└───────┬───────┘
        │
        ▼
┌────────────────────┐
│ Incident Submitted │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│    AI Analysis     │
│                    │
│ Attack Type        │
│ Severity           │
│ Similar Incidents  │
│ Playbook           │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│      Manager       │
│    Assignment      │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│      Analyst       │
│   Investigation    │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│     Resolution     │
│                    │
│ Root Cause         │
│ Resolution Steps   │
│ Final Classification│
│ Lessons Learned    │
└─────────┬──────────┘
          │
          ├───────────────► Knowledge Base
          │
          ▼
┌────────────────────┐
│ AI Training        │
│ Candidate          │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│ Admin Approval      │
└─────────┬──────────┘
          │
          ▼
┌────────────────────┐
│ Model Retraining    │
└────────────────────┘
```

---

# 🔒 Security

The platform includes:

- JWT authentication
- Role-based access control
- Protected backend APIs
- API Gateway
- Audit logging
- Controlled AI training approval
- Microservice separation
- On-premise-oriented architecture

---

# 📁 Project Structure

```text
Cyber-Incident-Management-System/
│
├── frontend/
│   └── React + Vite application
│
├── backend/
│   ├── api-gateway/
│   ├── discovery-service/
│   ├── user-service/
│   ├── incident-service/
│   ├── assignment-service/
│   ├── notification-service/
│   ├── knowledge-service/
│   ├── ai-service/
│   └── audit-service/
│
├── ml-service/
│   └── Python Flask ML application
│
└── README.md
```

---

# 🚀 Getting Started

## Prerequisites

Install the following:

- Java 17
- Maven
- Node.js
- npm
- Python 3.x
- Oracle Database
- MongoDB
- Git

---

## Backend

Start the services in approximately this order:

```text
1. Discovery Service
2. Backend Microservices
3. API Gateway
4. ML Service
5. Frontend
```

Configure the required:

- Database credentials
- JWT configuration
- Eureka configuration
- Service URLs
- Application properties

---

## ML Service

Install dependencies:

```bash
pip install flask scikit-learn
```

Start:

```bash
python app.py
```

ML service:

```text
http://localhost:5000
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# 📌 Project Highlights

SecureOps combines:

```text
Cybersecurity
       +
Full-Stack Development
       +
Microservices
       +
Artificial Intelligence
       +
Machine Learning
       +
Database Management
       +
RBAC
       +
Audit Logging
       +
Knowledge Management
```

The goal is to transform cybersecurity incident handling from a manual and disconnected process into a **structured, intelligent, and auditable incident-response workflow**.

---

# 🔮 Future Enhancements

- Additional ML attack categories
- Advanced threat intelligence integration
- Improved incident analytics
- Automated response actions
- Advanced real-time notifications
- Containerized deployment
- CI/CD pipeline
- Production deployment

---

# 👨‍💻 Author

**Vishwa M**

B.E. Electronics and Communication Engineering  
Karpagam College of Engineering

GitHub: **Vishwa-coder-06**

---

# 📄 Project Information

**Domain:** Cybersecurity / Defence Technology

**Project Type:** Full-Stack + AI/ML + Microservices

**Architecture:** Distributed Microservices

**Deployment Model:** On-Premise Oriented