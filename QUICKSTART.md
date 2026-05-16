# Quick Start Guide

## Getting Started with School Management System

### Step 1: Start MongoDB
```bash
mongod
```

### Step 2: Backend Setup
```bash
cd backend
npm install
npm run seed  # Seed initial data
npm run dev   # Start development server
```

Backend will run on: `http://localhost:5000`

### Step 3: Frontend Setup
```bash
cd frontend
npm install
npm start
```

Frontend will run on: `http://localhost:3000`

### Step 4: Login with Test Credentials

**Admin Dashboard:**
- Email: `admin@school.com`
- Password: `admin123`

**Teacher Dashboard:**
- Email: `teacher@school.com`
- Password: `teacher123`

**Student Dashboard:**
- Email: `student@school.com`
- Password: `student123`

**Parent Dashboard:**
- Email: `parent@school.com`
- Password: `parent123`

## Key Features to Try

### Admin
1. Go to "Fee Management" tab to view all fees
2. Go to "Students" tab to see all enrolled students
3. Create announcements for different audiences

### Teacher
1. Select a class and date
2. Mark attendance for students
3. Add grades for students
4. Send messages to students/parents

### Student
1. View your attendance record
2. Check your grades
3. View fee status
4. See announcements

### Parent
1. Monitor child's attendance
2. Check grades and performance
3. View fee status
4. Receive notifications

## WhatsApp Integration Setup

1. Create a Twilio account: https://www.twilio.com
2. Get your Account SID and Auth Token
3. Set up WhatsApp Business Account
4. Update `.env` file with:
   ```
   TWILIO_ACCOUNT_SID=your_sid
   TWILIO_AUTH_TOKEN=your_token
   TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
   ```

5. Configure webhook in Twilio:
   - URL: `http://your-domain/api/whatsapp/webhook`
   - Method: POST

## API Testing with Postman

### Register New User
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "New User",
  "email": "newuser@school.com",
  "phone": "+1234567895",
  "password": "password123",
  "role": "student"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@school.com",
  "password": "admin123"
}
```

### Get All Students
```
GET http://localhost:5000/api/students
Authorization: Bearer {token}
```

### Mark Attendance
```
POST http://localhost:5000/api/attendance
Authorization: Bearer {token}
Content-Type: application/json

{
  "studentId": "student_id_here",
  "date": "2026-05-16",
  "status": "present"
}
```

### Add Grade
```
POST http://localhost:5000/api/grades
Authorization: Bearer {token}
Content-Type: application/json

{
  "studentId": "student_id_here",
  "subject": "Mathematics",
  "examType": "midterm",
  "marks": 85,
  "grade": "A"
}
```

### Send WhatsApp Message
```
POST http://localhost:5000/api/messages
Authorization: Bearer {token}
Content-Type: application/json

{
  "recipientId": "recipient_id_here",
  "content": "Hello! This is a test message",
  "channel": "whatsapp"
}
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run dev
```

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify MongoDB is accessible

### CORS Errors
- Check frontend URL in backend CORS config
- Ensure API URL is correct in frontend `.env`

### WhatsApp Messages Not Sending
- Verify Twilio credentials
- Check phone number format (include country code)
- Ensure WhatsApp Business Account is active
- Check webhook URL is publicly accessible

## Project Structure Overview

```
school-management-system/
├── backend/          # Node.js/Express API
├── frontend/         # React web app
├── mobile/           # React Native app (coming soon)
└── README.md         # Full documentation
```

## Next Steps

1. Customize the system for your school
2. Add more classes and sections
3. Configure WhatsApp integration
4. Deploy to production
5. Add more features as needed

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review API endpoints documentation
3. Check browser console for errors
4. Check server logs for backend errors

---

Happy managing! 🎓
