const User = require('../models/User');
const Student = require('../models/Student');
const connectDB = require('../config/database');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@school.com',
      phone: '+1234567890',
      password: 'admin123',
      role: 'admin',
    });
    await admin.save();

    // Create teacher users
    const teacher1 = new User({
      name: 'John Teacher',
      email: 'teacher@school.com',
      phone: '+1234567891',
      password: 'teacher123',
      role: 'teacher',
    });
    await teacher1.save();

    // Create student users
    const student1 = new User({
      name: 'Ahmed Student',
      email: 'student@school.com',
      phone: '+1234567892',
      password: 'student123',
      role: 'student',
    });
    await student1.save();

    // Create parent user
    const parent1 = new User({
      name: 'Parent User',
      email: 'parent@school.com',
      phone: '+1234567893',
      password: 'parent123',
      role: 'parent',
    });
    await parent1.save();

    // Create student records
    const studentRecord1 = new Student({
      userId: student1._id,
      rollNumber: 'STU001',
      class: '1A',
      section: 'A',
      parentId: parent1._id,
      dateOfBirth: new Date('2010-05-15'),
      address: '123 Main Street',
      guardianName: 'Parent User',
      guardianPhone: '+1234567893',
    });
    await studentRecord1.save();

    const studentRecord2 = new Student({
      userId: new User({
        name: 'Fatima Student',
        email: 'fatima@school.com',
        phone: '+1234567894',
        password: 'student123',
        role: 'student',
      })._id,
      rollNumber: 'STU002',
      class: '1A',
      section: 'A',
      parentId: parent1._id,
      dateOfBirth: new Date('2010-06-20'),
      address: '456 Oak Avenue',
      guardianName: 'Parent User',
      guardianPhone: '+1234567893',
    });
    await studentRecord2.save();

    console.log('Database seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin - admin@school.com / admin123');
    console.log('Teacher - teacher@school.com / teacher123');
    console.log('Student - student@school.com / student123');
    console.log('Parent - parent@school.com / parent123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
