# Hospital Management System - API documentation

### **Base URL:** `http://localhost:5000` (Default)
### **Common Prefix:** `/api`

---

## 🔐 Authentication & User Management
**Base Path:** `/api/auth`

- **POST** `/register` - Register a new user (Public)
- **POST** `/login` - Login user and get token (Public)
- **GET** `/profile` - Get current user's profile (Requires Token)
- **PUT** `/profile` - Update current user's profile (Requires Token)
- **GET** `/users` - Get all users (Requires Token)
- **DELETE** `/users/:id` - Delete a specific user (Requires Token)
- **POST** `/reset-password` - Reset a user's password (Admin Only)

---

## 👨‍⚕️ Doctors
**Base Path:** `/api/doctors`

- **GET** `/` - Get all doctors (Public)
- **POST** `/` - Create a new doctor profile (Admin Only)
- **POST** `/login` - Login for doctors (Public)
- **PUT** `/:id` - Update doctor profile (Admin or the Doctor)
- **DELETE** `/:id` - Delete a doctor profile (Admin Only)

---

## 📅 Appointments
**Base Path:** `/api/appointments`

- **POST** `/` - Book a new appointment (User/Token required)
- **GET** `/my-appointments` - Get appointments for current user (User/Token required)
- **GET** `/doctor-appointments` - Get appointments for a specific doctor (Doctor or Admin)
- **PATCH** `/:id/status` - Update appointment status (Doctor or Admin)
- **DELETE** `/:id` - Cancel/Delete an appointment (User/Token required)

---

## 🏥 Departments
**Base Path:** `/api/departments`

- **GET** `/` - Get all hospital departments (Public)
- **POST** `/` - Create a new department (Admin Only)
- **PUT** `/:id` - Update department details (Admin Only)
- **DELETE** `/:id` - Remove a department (Admin Only)

---

## 💳 Payments
**Base Path:** `/api/payments`

- **POST** `/` - Create a new payment record
- **GET** `/` - Get all payment records
- **GET** `/user/:userId` - Get payments for a specific user

---

## 🔔 Notifications
**Base Path:** `/api/notifications`

- **POST** `/` - Create a notification
- **GET** `/user/:userId` - Get notifications for a specific user
- **PUT** `/:id/read` - Mark a notification as read
