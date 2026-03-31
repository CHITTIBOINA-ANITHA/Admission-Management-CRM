Admission Management & CRM (MVP)
Overview
A web-based system to manage college admissions with quota-based seat
allocation, applicant tracking, and admission confirmation.
Features
Master setup (Institution, Program, Intake)
Quota-based seat allocation (KCET, COMEDK, Management)
Applicant management with document tracking
Admission confirmation with unique ID generation
Dashboard with seat and fee insights
Business Rules
No seat allocation if quota is full
Quotas must equal total intake
Admission confirmed only after fee payment
Admission number is unique and immutable
Tech Stack
Frontend: React (Vite)  
Backend: Node.js   
Database: Mongodb
Setup
Backend
cd backend  
npm install  
npm start
Frontend
cd frontend  
npm install  
npm run dev
URL
http://localhost:5174
