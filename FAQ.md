# Frequently Asked Questions

## Installation & Setup

### Q: How do I install the project?
A: Follow the QUICKSTART.md guide:
1. Clone the repository
2. Install backend dependencies: `cd backend && npm install`
3. Install frontend dependencies: `cd frontend && npm install`
4. Configure `.env` files
5. Start MongoDB
6. Run `npm run seed` to populate test data
7. Start backend: `npm run dev` (in backend folder)
8. Start frontend: `npm start` (in frontend folder)

### Q: What if MongoDB connection fails?
A: 
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify MongoDB is accessible on localhost:27017
- For MongoDB Atlas, whitelist your IP address

### Q: Can I use MongoDB Atlas instead of local MongoDB?
A: Yes! Update the `MONGODB_URI` in `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school-management
```

### Q: What Node.js version do I need?
A: Node.js 14 or higher. Check with: `node --version`

---

## WhatsApp Integration

### Q: How do I set up WhatsApp integration?
A:
1. Create a Twilio account at https://www.twilio.com
2. Get your Account SID and Auth Token
3. Set up WhatsApp Business Account
4. Get your WhatsApp number
5. Add to `.env`:
```
TWILIO_ACCOUNT_SID=your_sid
TWILIO_AUTH_TOKEN=your_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
```

### Q: Why aren't WhatsApp messages sending?
A:
- Verify Twilio credentials are correct
- Check phone number format (include country code)
- Ensure WhatsApp Business Account is active
- Check webhook URL is publicly accessible
- Review Twilio logs for errors

### Q: Can I test WhatsApp without a real account?
A: Yes, use Twilio's sandbox:
1. Go to Twilio Console > Messaging > Try it out > Send an SMS
2. Use the sandbox WhatsApp number for testing

---

## Authentication & Users

### Q: How do I reset a user password?
A: Currently, there's no password reset feature. You can:
1. Delete the user and create a new one
2. Manually update the database
3. Implement a password reset feature

### Q: Can I change a user's role?
A: Yes, update the `role` field in the User model:
```javascript
await User.findByIdAndUpdate(userId, { role: 'admin' });
```

### Q: How do I create a new admin user?
A:
```bash
# Use the seed script and modify it, or:
# Login as admin and create through the UI (if implemented)
```

### Q: What if I forget the admin password?
A: The test credentials are:
- Email: `admin@school.com`
- Password: `admin123`

---

## Features & Functionality

### Q: How do I add a new class?
A: Classes are currently hardcoded in the frontend. To add more:
1. Update the class options in TeacherDashboard.js
2. Add to your database records

### Q: Can I customize the fee types?
A: Yes, update the Fee model:
```javascript
feeType: {
  type: String,
  enum: ['tuition', 'transport', 'uniform', 'activity', 'other', 'your_type'],
}
```

### Q: How do I export data?
A: Currently not implemented. You can:
1. Use MongoDB export tools
2. Implement an export feature
3. Use the API to fetch and export data

### Q: Can I add more user roles?
A: Yes, update:
1. User model role enum
2. Frontend role checks
3. Backend role middleware
4. Add new dashboard component

---

## Deployment

### Q: How do I deploy to production?
A: See DEPLOYMENT.md for detailed instructions for:
- Heroku
- AWS
- Docker
- Vercel

### Q: What's the best hosting option?
A:
- **Backend**: Heroku, AWS, DigitalOcean
- **Frontend**: Vercel, Netlify, AWS S3
- **Database**: MongoDB Atlas, AWS RDS

### Q: How do I set up a custom domain?
A:
1. Register domain with a registrar
2. Update DNS records to point to your hosting
3. Configure SSL certificate
4. Update API URLs in frontend

### Q: How do I backup my data?
A:
- MongoDB Atlas: Automatic backups
- Manual: Use `mongodump` and `mongorestore`
- Regular exports of important data

---

## Performance & Optimization

### Q: The app is slow. How do I optimize?
A:
1. Add database indexes
2. Implement pagination
3. Use caching
4. Optimize API queries
5. Compress images
6. Use CDN for static files

### Q: How do I monitor performance?
A:
- Use browser DevTools
- Check server logs
- Monitor database queries
- Use APM tools (New Relic, DataDog)

---

## Security

### Q: Is the app secure?
A: It includes:
- JWT authentication
- Password hashing
- Role-based access control
- CORS configuration
- Input validation

For production, also:
- Use HTTPS
- Enable rate limiting
- Regular security audits
- Keep dependencies updated

### Q: How do I secure sensitive data?
A:
- Use environment variables
- Never commit `.env` files
- Use HTTPS
- Implement encryption for sensitive fields
- Regular security updates

### Q: What about GDPR compliance?
A: Consider:
- Data privacy policies
- User consent management
- Data export/deletion features
- Audit logging

---

## Troubleshooting

### Q: I get "CORS error"
A:
- Check backend CORS configuration
- Verify frontend API URL
- Ensure backend is running
- Check browser console for details

### Q: API returns 401 Unauthorized
A:
- Token might be expired
- Token might be invalid
- User might not be logged in
- Check localStorage for token

### Q: Database connection timeout
A:
- MongoDB might not be running
- Connection string might be wrong
- Network might be blocked
- Check firewall settings

### Q: Port already in use
A:
```bash
# Find process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run dev
```

---

## Development Tips

### Q: How do I debug the backend?
A:
```bash
# Use Node debugger
node --inspect server.js

# Or use VS Code debugger
# Add breakpoints and press F5
```

### Q: How do I debug the frontend?
A:
- Use React DevTools browser extension
- Use browser DevTools (F12)
- Add console.log statements
- Use VS Code debugger

### Q: How do I test API endpoints?
A:
- Use Postman
- Use Insomnia
- Use curl commands
- Use VS Code REST Client

### Q: How do I add new features?
A:
1. Create database model if needed
2. Create API endpoint
3. Create frontend component
4. Test thoroughly
5. Update documentation

---

## Getting Help

### Q: Where can I get help?
A:
1. Check this FAQ
2. Read the documentation files
3. Check GitHub issues
4. Search Stack Overflow
5. Ask in community forums

### Q: How do I report a bug?
A:
1. Check if it's already reported
2. Create a detailed issue
3. Include steps to reproduce
4. Include error messages
5. Include environment details

### Q: How do I request a feature?
A:
1. Check if it's already requested
2. Create a feature request issue
3. Describe the feature clearly
4. Explain why you need it
5. Suggest implementation if possible

---

## More Questions?

If you can't find the answer here:
1. Check the README.md
2. Check the API_DOCS.md
3. Check the DEPLOYMENT.md
4. Open an issue on GitHub
5. Contact the maintainers

---

**Last Updated:** 2026-05-16

**Version:** 1.0.0
