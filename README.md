# Job Junction - Secure MERN Job Portal

Job Junction is a comprehensive job search and posting platform built using the MERN (MongoDB, Express.js, React, Node.js) stack. It features a robust authentication system with JWT, data isolation for job postings, and a dynamic user interface.

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| **User Authentication** | Secure Signup and Login system using `bcryptjs` for hashing and `jsonwebtoken` (JWT) for session management. |
| **Job Posting** | Authenticated users can post jobs with detailed descriptions, salary ranges, and company information. |
| **Data Isolation** | Strict server-side checks ensure users can only edit or delete jobs they personally posted. |
| **Dynamic Search** | Real-time search and filtering for jobs by title, company, location, and salary type. |
| **Responsive Design** | A mobile-first, premium UI with glassmorphism effects and smooth transitions. |
| **Drag & Drop UI** | Intuitive job management interface with drag-and-drop support for images and resumes. |

---

## 📊 System Diagrams

### 1. High-Level Architecture
```mermaid
graph TD
    A[Client - React] <--> B[API - Express.js]
    B <--> C[Auth Middleware - JWT]
    B <--> D[Database - MongoDB Atlas]
    C --> E[User Collection]
    B --> F[Jobs Collection]
```

### 2. User Authentication Flow
```mermaid
sequenceDiagram
    User->>Frontend: Enter Credentials
    Frontend->>Backend: POST /auth/signup (or login)
    Backend->>DB: Check/Store User
    DB-->>Backend: Success
    Backend-->>Frontend: Return JWT Token
    Frontend->>LocalStorage: Save Token & User Data
```

### 3. Job Posting & Data Ownership
```mermaid
graph LR
    A[User] -->|JWT Token| B[Post Job Route]
    B -->|Verify Token| C{Authenticated?}
    C -->|Yes| D[Inject UserID]
    D -->|Save| E[MongoDB: postedByUserId]
    C -->|No| F[401 Unauthorized]
```

### 4. Data Isolation Logic (Edit/Delete)
```mermaid
flowchart TD
    Start([Request Edit]) --> CheckToken[Verify JWT Token]
    CheckToken --> FetchJob[Find Job in DB]
    FetchJob --> Compare[job.postedByUserId === currentUserId?]
    Compare -->|Yes| Allow[Proceed with Update/Delete]
    Compare -->|No| Deny[Error: Access Denied]
    Allow --> End([Success])
    Deny --> End
```

### 5. Application Flow (Protected)
```mermaid
sequenceDiagram
    User->>JobDetails: Click 'Apply Now'
    JobDetails->>Auth: Check user state
    alt Not Logged In
        Auth-->>User: Show Login Required Popup
        User->>Login: Redirect to Login
    else Logged In
        User->>JobDetails: Enter Resume Link
        JobDetails->>Backend: POST /job/:id (with resume)
        Backend-->>User: Success Notification
    end
```

### 6. Search & Filtering Engine
```mermaid
graph TD
    Input[Search Query] --> Filter1[Title Filter]
    Filter1 --> Filter2[Location Filter]
    Filter2 --> Filter3[Salary Filter]
    Filter3 --> Output[Filtered Job List]
```

### 7. Database Schema
```mermaid
erDiagram
    USER ||--o{ JOB : posts
    USER {
        string _id
        string email
        string password
        string displayName
    }
    JOB {
        string _id
        string jobTitle
        string companyName
        string postedByUserId
        float minPrice
        float maxPrice
    }
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- Git

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ahmad-Abudllah-Ahmad/job-portal-with-mongo-db-and-auth.git
   cd job-portal-with-mongo-db-and-auth
   ```

2. **Backend Setup**
   ```bash
   cd job-portal-server
   npm install
   ```
   Create a `.env` file in `job-portal-server`:
   ```env
   PORT=3000
   DB_USER=your_username
   DB_PASSWORD=your_password
   JWT_SECRET=your_super_secret_key
   ```

3. **Frontend Setup**
   ```bash
   cd ../job-portal-client
   npm install
   ```

4. **Run the Application**
   - Backend: `npm run dev` (Runs on port 3000)
   - Frontend: `npm run dev` (Runs on port 5173)

---

## 🛡️ Security Implementation
- **JWT:** Used for stateless authentication.
- **Bcrypt:** Passwords are never stored in plain text.
- **CORS:** Restricted to trusted origins.
- **Middleware:** Routes are protected by a `verifyToken` layer.

---

## 📜 License
Copyright by © Abdul Rehman. All Rights Reserved.
