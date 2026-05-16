import React, { useState, useEffect } from 'react';
import { messageAPI, studentAPI } from '../services/api';
import './Messages.css';

const Messages = ({ user }) => {
  const [messages, setMessages] = useState([]);
  const [recipients, setRecipients] = useState([]);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [channel, setChannel] = useState('in-app');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecipients();
  }, []);

  useEffect(() => {
    if (selectedRecipient) {
      fetchMessages();
    }
  }, [selectedRecipient]);

  const fetchRecipients = async () => {
    try {
      if (user.role === 'teacher' || user.role === 'admin') {
        const response = await studentAPI.getStudents();
        setRecipients(response.data.data.map(s => ({
          id: s.userId._id,
          name: s.userId.name,
          phone: s.userId.phone,
        })));
      }
    } catch (error) {
      console.error('Error fetching recipients:', error);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await messageAPI.getMessages({ conversationWith: selectedRecipient });
      setMessages(response.data.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageContent.trim() || !selectedRecipient) return;

    try {
      setLoading(true);
      await messageAPI.sendMessage({
        recipientId: selectedRecipient,
        content: messageContent,
        channel,
      });
      setMessageContent('');
      fetchMessages();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="messages-container">
      <h2>Messages</h2>
      <div className="messages-layout">
        <div className="recipients-list">
          <h3>Recipients</h3>
          {recipients.map(recipient => (
            <div
              key={recipient.id}
              className={`recipient-item ${selectedRecipient === recipient.id ? 'active' : ''}`}
              onClick={() => setSelectedRecipient(recipient.id)}
            >
              {recipient.name}
            </div>
          ))}
        </div>

        <div className="messages-chat">
          {selectedRecipient ? (
            <>
              <div className="messages-list">
                {messages.map(msg => (
                  <div
                    key={msg._id}
                    className={`message ${msg.senderId === user.id ? 'sent' : 'received'}`}
                  >
                    <p>{msg.content}</p>
                    <span className="message-time">
                      {new Date(msg.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="message-form">
                <div className="form-group">
                  <select value={channel} onChange={(e) => setChannel(e.target.value)}>
                    <option value="in-app">In-App</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                    placeholder="Type your message..."
                  />
                  <button type="submit" disabled={loading}>
                    {loading ? 'Sending...' : 'Send'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="no-selection">Select a recipient to start messaging</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
