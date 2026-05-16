# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints (except `/auth/register` and `/auth/login`) require JWT token in header:
```
Authorization: Bearer {token}
```

## Response Format
```json
{
  "success": true/false,
  "message": "Response message",
  "data": {}
}
```

---

## Authentication Endpoints

### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "User Name",
  "email": "user@school.com",
  "phone": "+1234567890",
  "password": "password123",
  "role": "student" // admin, teacher, student, parent
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_id",
      "name": "User Name",
      "email": "user@school.com",
      "role": "student"
    },
    "token": "jwt_token"
  }
}
```

### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@school.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_id",
      "name": "User Name",
      "email": "user@school.com",
      "role": "student"
    },
    "token": "jwt_token"
  }
}
```

### Get Profile
```
GET /auth/profile
Authorization: Bearer {token}

Response:
{
  "success": true,
  "message": "Profile retrieved",
  "data": {
    "_id": "user_id",
    "name": "User Name",
    "email": "user@school.com",
    "phone": "+1234567890",
    "role": "student",
    "profilePicture": null,
    "isActive": true,
    "lastLogin": "2026-05-16T10:00:00Z"
  }
}
```

### Update Profile
```
PUT /auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "New Name",
  "phone": "+1234567890",
  "profilePicture": "url_to_image"
}
```

---

## Student Endpoints

### Get All Students
```
GET /students?class=1A&section=A
Authorization: Bearer {token}

Query Parameters:
- class: Filter by class
- section: Filter by section

Response:
{
  "success": true,
  "message": "Students retrieved",
  "data": [
    {
      "_id": "student_id",
      "userId": {
        "_id": "user_id",
        "name": "Student Name",
        "email": "student@school.com",
        "phone": "+1234567890"
      },
      "rollNumber": "STU001",
      "class": "1A",
      "section": "A",
      "dateOfBirth": "2010-05-15",
      "address": "123 Main Street"
    }
  ]
}
```

### Get Student by ID
```
GET /students/:id
Authorization: Bearer {token}
```

### Create Student
```
POST /students
Authorization: Bearer {token}
Role: admin, teacher
Content-Type: application/json

{
  "userId": "user_id",
  "rollNumber": "STU001",
  "class": "1A",
  "section": "A",
  "parentId": "parent_user_id",
  "dateOfBirth": "2010-05-15",
  "address": "123 Main Street",
  "guardianName": "Parent Name",
  "guardianPhone": "+1234567890"
}
```

### Update Student
```
PUT /students/:id
Authorization: Bearer {token}
Role: admin, teacher
Content-Type: application/json

{
  "class": "1B",
  "section": "B"
}
```

---

## Grade Endpoints

### Add Grade
```
POST /grades
Authorization: Bearer {token}
Role: teacher, admin
Content-Type: application/json

{
  "studentId": "student_id",
  "subject": "Mathematics",
  "examType": "midterm", // midterm, final, quiz, assignment
  "marks": 85,
  "grade": "A", // A+, A, B+, B, C+, C, D, F
  "remarks": "Good performance"
}
```

### Get Student Grades
```
GET /grades/student/:studentId
Authorization: Bearer {token}

Response:
{
  "success": true,
  "message": "Grades retrieved",
  "data": [
    {
      "_id": "grade_id",
      "studentId": "student_id",
      "subject": "Mathematics",
      "examType": "midterm",
      "marks": 85,
      "grade": "A",
      "remarks": "Good performance",
      "teacherId": {
        "_id": "teacher_id",
        "name": "Teacher Name"
      },
      "date": "2026-05-16T10:00:00Z"
    }
  ]
}
```

### Get Grades by Subject
```
GET /grades?subject=Mathematics&examType=midterm
Authorization: Bearer {token}
```

---

## Attendance Endpoints

### Mark Attendance
```
POST /attendance
Authorization: Bearer {token}
Role: teacher, admin
Content-Type: application/json

{
  "studentId": "student_id",
  "date": "2026-05-16",
  "status": "present", // present, absent, leave
  "remarks": "Optional remarks"
}
```

### Get Attendance Records
```
GET /attendance?studentId=student_id&startDate=2026-05-01&endDate=2026-05-31
Authorization: Bearer {token}

Query Parameters:
- studentId: Filter by student
- startDate: Start date (YYYY-MM-DD)
- endDate: End date (YYYY-MM-DD)
```

### Get Student Attendance
```
GET /attendance/student/:studentId
Authorization: Bearer {token}

Response:
{
  "success": true,
  "message": "Student attendance retrieved",
  "data": {
    "attendance": [...],
    "stats": {
      "total": 20,
      "present": 18,
      "absent": 1,
      "leave": 1
    }
  }
}
```

---

## Fee Endpoints

### Add Fee
```
POST /fees
Authorization: Bearer {token}
Role: admin
Content-Type: application/json

{
  "studentId": "student_id",
  "amount": 5000,
  "feeType": "tuition", // tuition, transport, uniform, activity, other
  "dueDate": "2026-06-30"
}
```

### Record Payment
```
POST /fees/payment
Authorization: Bearer {token}
Role: admin
Content-Type: application/json

{
  "feeId": "fee_id",
  "paymentMethod": "cash" // cash, check, bank_transfer, online
}
```

### Get Student Fees
```
GET /fees/student/:studentId
Authorization: Bearer {token}

Response:
{
  "success": true,
  "message": "Fees retrieved",
  "data": {
    "fees": [...],
    "summary": {
      "total": 15000,
      "paid": 10000,
      "pending": 5000,
      "overdue": 0
    }
  }
}
```

### Get All Fees
```
GET /fees?status=pending
Authorization: Bearer {token}
Role: admin

Query Parameters:
- status: pending, paid, overdue
```

---

## Message Endpoints

### Send Message
```
POST /messages
Authorization: Bearer {token}
Content-Type: application/json

{
  "recipientId": "recipient_user_id",
  "content": "Message content",
  "channel": "in-app" // in-app, whatsapp, email, sms
}
```

### Get Messages
```
GET /messages?conversationWith=user_id
Authorization: Bearer {token}

Query Parameters:
- conversationWith: User ID to get conversation with
```

### Mark Message as Read
```
PUT /messages/:messageId/read
Authorization: Bearer {token}
```

---

## Announcement Endpoints

### Create Announcement
```
POST /announcements
Authorization: Bearer {token}
Role: admin, teacher
Content-Type: application/json

{
  "title": "Announcement Title",
  "content": "Announcement content",
  "targetAudience": "all", // all, students, teachers, parents, class
  "targetClass": "1A", // Required if targetAudience is 'class'
  "isUrgent": false
}
```

### Get Announcements
```
GET /announcements?targetAudience=all
Authorization: Bearer {token}

Query Parameters:
- targetAudience: Filter by audience
```

---

## WhatsApp Webhook

### Receive WhatsApp Messages
```
POST /whatsapp/webhook

Twilio sends:
{
  "From": "whatsapp:+1234567890",
  "Body": "Message content",
  "MessageSid": "message_id"
}
```

### Webhook Status
```
GET /whatsapp/webhook/status

Response:
{
  "status": "WhatsApp webhook is active"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Invalid input"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid token"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Rate Limiting

Currently not implemented. Consider adding for production:
- 100 requests per minute per IP
- 1000 requests per hour per user

---

## Pagination

Currently not implemented. Consider adding for large datasets:
```
GET /students?page=1&limit=10
```

---

For more information, see README.md and QUICKSTART.md
