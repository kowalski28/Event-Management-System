1. Project Overview

This system allows users to browse upcoming events & workshops and register for them. Administrators can create, edit, delete events, and manage registrations through a secure admin dashboard.

2. Primary Users
2.1 Public User (Attendee)

View upcoming events

Register for a selected event

Receive confirmation & email (optional future enhancement)

2.2 Admin

Add new event

Modify existing event

Delete event

View all registrations per event

Login authentication (JWT)

3. Tech Stack
Layer	Technology
Frontend UI	React + Tailwind CSS
Backend	Node.js + Express
Database	SQLite
ORM	Prisma
Auth	JWT-based authentication
Hosting	(Future choice: Vercel + Railway / Render / AWS)
4. Functional Requirements
4.1 User Functionalities

View upcoming events

Search events

Filter events by category/date

Event detail page

Register for event (form with name, email, phone)

Prevent duplicate registration

4.2 Admin Functionalities

Admin login

Add event (title, description, venue, time, speaker, seats, price optional)

Update event details

Delete event

View list of registered users for each event

Export registrations CSV (future enhancement)

Dashboard statistics (optional later):

Total events

Upcoming events

Participants count

5. Non-Functional Requirements

Simple UI

Fast & scalable

Database access through Prisma

Secure APIs

Admin operations must require JWT authentication

SQL injection protected

Input validation

6. UI/UX Specification
User Side Screens

Home Page / Upcoming Events list

Event Details Page

Registration Form

Registration Success Page

Admin Screens

Admin Login

Dashboard

Create / Edit Event Page

Event Registrations Page

7. Database Schema (Prisma Models)
model User {
  id          Int      @id @default(autoincrement())
  email       String   @unique
  password    String
  role        String   @default("admin")
}

model Event {
  id          Int       @id @default(autoincrement())
  title       String
  description String
  date        DateTime
  venue       String
  category    String?
  maxSeats    Int?
  createdAt   DateTime  @default(now())
  registrations Registration[]
}

model Registration {
  id        Int     @id @default(autoincrement())
  name      String
  email     String
  phone     String
  eventId   Int
  event     Event   @relation(fields: [eventId], references: [id])
  createdAt DateTime @default(now())
}

8. API Specification
Public APIs
GET /api/events

Returns all upcoming events.

GET /api/events/:id

Returns event details.

POST /api/events/:id/register

Creates a registration entry.

Request body:

{
  "name": "John",
  "email": "john@mail.com",
  "phone": "1234"
}

Admin APIs (JWT required)
POST /api/admin/login
{ "email": "...", "password": "..." }


Returns token.

POST /api/admin/events

Create new event.

PUT /api/admin/events/:id

Edit event.

DELETE /api/admin/events/:id

Delete event.

GET /api/admin/events/:id/registrations

Returns all attendees for that event.

9. Authentication & Security

Admin login generates JWT

User registration is public

Passwords hashed using bcrypt

JWT stored in HTTP‐only cookie

Backend validates:

Empty inputs

Email format

No duplicate registrations

10. Example Frontend Component Structure (React)
src/
 ├─ components/
 │   ├─ EventCard.jsx
 │   ├─ Navbar.jsx
 │   ├─ AdminSidebar.jsx
 │
 ├─ pages/
 │   ├─ Home.jsx
 │   ├─ EventDetail.jsx
 │   ├─ Register.jsx
 │   ├─ AdminLogin.jsx
 │   ├─ AdminDashboard.jsx
 │   ├─ AdminEventManage.jsx
 │   ├─ AdminRegistrations.jsx
 │
 ├─ api/
 │   ├─ events.js
 │   ├─ admin.js
 │
 ├─ styles/
 │   ├─ globals.css
 │
 ├─ App.jsx
 ├─ main.jsx

11. Tailwind UI Style Guideline

Minimal modern UI

Light theme default

Card layout for events

Buttons:

bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md

12. Development Timeline
Phase 1 – Backend & DB (3 days)

Setup Node, Express

Setup Prisma + SQLite

Generate initial schema

Implement public endpoints

Phase 2 – Frontend User (4 days)

Events display

Event detail

Registration form

Phase 3 – Admin Dashboard (4 days)

Admin login

Event CRUD

View registrations

Phase 4 – Testing + Deployment (3 days)

Unit tests

UI validation

Deployment

13. Future Enhancements

Email notification

QR code ticket

Online payment integration

Event categories & tags

Pagination & search

Waitlist when seats are full

Event reminders SMS/email

Speaker profiles

Google login for user

14. Success Criteria

System correctly lists events

Admin can create & manage events

Users can successfully register

All data stored in SQLite

Admin protected with JWT