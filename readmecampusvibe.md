# 🎉 CampusVibes – Smart Event Management Platform

CampusVerse is a full-stack MERN application that simplifies the management of college events, hackathons, workshops, seminars, cultural festivals, and technical competitions.

---

## 🚀 Features

### 👨‍🎓 Student Module
- User Registration & Login
- JWT Authentication
- Browse Upcoming Events
- Event Search & Filtering
- Event Registration
- View Registered Events
- Download Participation Certificates

### 👨‍💼 Organizer Module
- Create New Events
- Edit Event Details
- Delete Events
- Manage Participants
- Monitor Registrations
- View Event Statistics

### 🔐 Security
- JWT Authentication
- Password Hashing with Bcrypt
- Protected Routes
- Role-Based Access Control

---

## 🛠️ Technologies Used

### Frontend
- React.js
- React Router DOM
- Bootstrap
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Token)
- BcryptJS

---

## 📂 Project Structure

```bash
CampusVerse/
│
├── Backend/
├── Frontend/
└── README.md
```

## ⚙️ Installation & Setup


### Backend

```bash
cd Backend
Install commands:
npm install
npm init -y
npm install express
npm install mongoose
npm install cors
npm install dotenv
npm install bcryptjs
npm install jsonwebtoken
npm install pdfkit

Development dependency:

npm install --save-dev nodemon

npm run dev
# BACKEND PACKAGE USAGE
Backend Package Uses
Package	Purpose
express	Create REST API server
mongoose	Connect Node.js with MongoDB
cors	Allow frontend-backend communication
dotenv	Store environment variables
bcryptjs	Encrypt user passwords
jsonwebtoken	JWT Authentication
pdfkit	Generate PDF certificates
nodemon	Automatically restart server during development

``` 
<!-- Backend Checking  -->


Backend package.json (Main Dependencies)
{
  "dependencies": {
    "bcryptjs": "^3.x",
    "cors": "^2.x",
    "dotenv": "^17.x",
    "express": "^5.x",
    "jsonwebtoken": "^9.x",
    "mongoose": "^8.x",
    "pdfkit": "^0.17.x"
  },
  "devDependencies": {
    "nodemon": "^3.x"
    }
  }

### Frontend

```bash
cd Frontend/college-event-portal


Create project

npm create vite@latest

Install dependencies

npm install

Install React Router

npm install react-router-dom

Install Axios

npm install axios

Install QR Code

npm install qrcode.react
# Frontend Usage
Frontend Package Uses
Package	Purpose
react	Build UI
react-dom	Render React app
react-router-dom	Routing between pages
axios	Call backend APIs
qrcode.react	Generate QR Code Tickets
vite	Fast React development tool
```
<!-- DePendencies checking -->
Frontend package.json (Main Dependencies)
{
  "dependencies": {
    "axios": "^1.x",
    "qrcode.react": "^4.x",
    "react": "^19.x",
    "react-dom": "^19.x",
    "react-router-dom": "^7.x"
  },
  "devDependencies": {
    "vite": "^7.x"
  }
}


---

## 🎯 Future Enhancements

- Razorpay Payment Integration
- Email Notifications
- QR Code Event Check-In
- Attendance Tracking
- AI Event Recommendations

---


B.Tech Student | MERN Stack Developer

---

## 📄 License

This project is developed for educational and academic purposes.
