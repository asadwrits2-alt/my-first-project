const Announcement = require('../models/Announcement');
const Message = require('../models/Message');
const User = require('../models/User');
const Student = require('../models/Student');
const { sendResponse, handleError } = require('../utils/helpers');
const { sendWhatsAppMessage } = require('../utils/whatsapp');

const createAnnouncement = async (req, res) => {
  try {
    const { title, content, targetAudience, targetClass, isUrgent } = req.body;

    const announcement = new Announcement({
      title,
      content,
      createdBy: req.user.id,
      targetAudience,
      targetClass,
      isUrgent,
    });

    await announcement.save();

    if (isUrgent) {
      await notifyUsers(announcement, targetAudience, targetClass);
    }

    sendResponse(res, 201, 'Announcement created', announcement);
  } catch (error) {
    handleError(res, error);
  }
};

const notifyUsers = async (announcement, targetAudience, targetClass) => {
  try {
    let users = [];

    if (targetAudience === 'all') {
      users = await User.find({ role: { $in: ['student', 'teacher', 'parent'] } });
    } else if (targetAudience === 'parents') {
      const students = await Student.find(targetClass ? { class: targetClass } : {}).populate('parentId');
      users = students.map(s => s.parentId).filter(Boolean);
    } else if (targetAudience === 'class') {
      const students = await Student.find({ class: targetClass }).populate('userId');
      users = students.map(s => s.userId);
    } else {
      users = await User.find({ role: targetAudience });
    }

    for (const user of users) {
      if (user.phone) {
        const message = `📢 ${announcement.title}: ${announcement.content}`;
        await sendWhatsAppMessage(user.phone, message).catch(err => console.log('WhatsApp send failed:', err));
      }
    }
  } catch (error) {
    console.error('Notification error:', error);
  }
};

const getAnnouncements = async (req, res) => {
  try {
    const { targetAudience } = req.query;
    const filter = {};
    if (targetAudience) filter.targetAudience = targetAudience;

    const announcements = await Announcement.find(filter)
      .populate('createdBy', 'name role')
      .sort({ publishedAt: -1 });

    sendResponse(res, 200, 'Announcements retrieved', announcements);
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = { createAnnouncement, getAnnouncements };
