# School Management System - MERN Stack

A comprehensive school management system built with MERN (MongoDB, Express, React, Node.js) stack with WhatsApp integration for notifications.

## Features

### Core Features
- **User Authentication**: Secure login for Admin, Teachers, Students, and Parents
- **Student Management**: Create and manage student profiles with class and section
- **Attendance Tracking**: Mark and view attendance records
- **Grade Management**: Record and view student grades
- **Fee Management**: Track student fees with payment status
- **Announcements**: Create and broadcast announcements to specific audiences
- **Messaging**: In-app messaging system with WhatsApp integration
- **WhatsApp Integration**: Send notifications, alerts, and two-way messaging

### User Roles
1. **Admin**: Full system access, manage fees, students, and announcements
2. **Teacher**: Mark attendance, add grades, create announcements
3. **Student**: View grades, attendance, fees, and announcements
4. **Parent**: Monitor child's progress, fees, and receive notifications

## Project Structure

```
school-management-system/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── twilio.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── gradeController.js
│   │   ├── attendanceController.js
│   │   ├── feeController.js
│   │   ├── messageController.js
│   │   └── announcementController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Grade.js
│   │   ├── Attendance.js
│   │   ├── Fee.js
│   │   ├── Message.js
│   │   └── Announcement.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── gradeRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── feeRoutes.js
│   │   ├── messageRoutes.js
│   │   └── announcementRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   ├── helpers.js
│   │   └── whatsapp.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.js
│   │   │   │   └── Auth.css
│   │   │   └── Dashboard/
│   │   │       ├── StudentDashboard.js
│   │   │       ├── TeacherDashboard.js
│   │   │       ├── AdminDashboard.js
│   │   │       ├── Dashboard.css
│   │   │       ├── TeacherDashboard.css
│   │   │       └── AdminDashboard.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   ├── index.css
│   │   └── .env
│   └── package.json
└── mobile/
    └── (React Native app - coming soon)
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Twilio Account (for WhatsApp integration)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school-management
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890

NODE_ENV=development
```

5. Start MongoDB:
```bash
mongod
```

6. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student

### Grades
- `POST /api/grades` - Add grade
- `GET /api/grades/student/:studentId` - Get student grades
- `GET /api/grades` - Get grades by subject/exam type

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance` - Get attendance records
- `GET /api/attendance/student/:studentId` - Get student attendance

### Fees
- `POST /api/fees` - Add fee
- `POST /api/fees/payment` - Record payment
- `GET /api/fees/student/:studentId` - Get student fees
- `GET /api/fees` - Get all fees

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages` - Get messages
- `PUT /api/messages/:messageId/read` - Mark message as read

### Announcements
- `POST /api/announcements` - Create announcement
- `GET /api/announcements` - Get announcements

## WhatsApp Integration

### Setup Twilio WhatsApp

1. Create a Twilio account at https://www.twilio.com
2. Get your Account SID and Auth Token
3. Set up WhatsApp Business Account
4. Get your WhatsApp number
5. Add credentials to `.env` file

### Features
- Send attendance alerts to parents
- Send grade notifications
- Send fee reminders
- Two-way messaging between teachers and parents
- Urgent announcements via WhatsApp

## Test Credentials

### Admin
- Email: `admin@school.com`
- Password: `admin123`

### Teacher
- Email: `teacher@school.com`
- Password: `teacher123`

### Student
- Email: `student@school.com`
- Password: `student123`

### Parent
- Email: `parent@school.com`
- Password: `parent123`

## Database Models

### User
- name, email, phone, password, role, profilePicture, isActive, lastLogin

### Student
- userId, rollNumber, class, section, parentId, dateOfBirth, address, guardianName, guardianPhone

### Grade
- studentId, subject, examType, marks, grade, remarks, teacherId, date

### Attendance
- studentId, date, status (present/absent/leave), remarks, markedBy

### Fee
- studentId, amount, feeType, dueDate, paidDate, status, paymentMethod, remarks

### Message
- senderId, recipientId, content, messageType, channel, whatsappMessageId, isRead, readAt

### Announcement
- title, content, createdBy, targetAudience, targetClass, attachments, isUrgent, publishedAt

## Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Role-based access control (RBAC)
- Protected API endpoints
- CORS enabled
- Input validation

## Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Timetable management
- [ ] Leave management
- [ ] Parent-teacher meetings scheduling
- [ ] Online exam system
- [ ] Document management
- [ ] Advanced reporting and analytics
- [ ] Multi-language support

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB is accessible

### WhatsApp Not Sending
- Verify Twilio credentials
- Check phone number format (include country code)
- Ensure WhatsApp Business Account is active

### CORS Errors
- Check frontend URL in backend CORS configuration
- Ensure API URL is correct in frontend `.env`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for educational purposes

## Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ for educational institutions**
