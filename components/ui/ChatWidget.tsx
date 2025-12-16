'use client';

import { useState } from 'react';
import styles from './ChatWidget.module.css';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const whatsappNumber = '+971501234567'; // Replace with your actual WhatsApp number

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const quickMessages = [
    { id: 1, text: 'I need help with visa services', icon: '📄' },
    { id: 2, text: 'Book a hotel for me', icon: '🏨' },
    { id: 3, text: 'I want to rent a car', icon: '🚗' },
    { id: 4, text: 'VIP airport pickup service', icon: '✨' },
    { id: 5, text: 'Medical travel assistance', icon: '🏥' },
    { id: 6, text: 'Embassy appointment help', icon: '📅' },
  ];

  const handleQuickMessage = (text: string) => {
    const encodedMessage = encodeURIComponent(text);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={toggleChat}
        className={`${styles.chatButton} ${isOpen ? styles.open : ''}`}
        aria-label="Open chat"
      >
        {isOpen ? (
          <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
        {!isOpen && <span className={styles.badge}>Live</span>}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={styles.chatWindow}>
          {/* Header */}
          <div className={styles.chatHeader}>
            <div className={styles.headerContent}>
              <div className={styles.avatarWrapper}>
                <div className={styles.avatar}>
                  <svg fill="currentColor" viewBox="0 0 24 24" className={styles.avatarIcon}>
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <span className={styles.onlineIndicator}></span>
              </div>
              <div className={styles.headerText}>
                <h3 className={styles.headerTitle}>ARAT Travel Support</h3>
                <p className={styles.headerSubtitle}>Online - We reply instantly</p>
              </div>
            </div>
          </div>

          {/* Chat Body */}
          <div className={styles.chatBody}>
            {/* Welcome Message */}
            <div className={styles.messageGroup}>
              <div className={styles.botMessage}>
                <p className={styles.messageText}>
                  👋 Hi! Welcome to ARAT Travel! How can we help you today?
                </p>
                <span className={styles.messageTime}>Just now</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className={styles.quickActions}>
              <p className={styles.quickActionsLabel}>Quick Actions:</p>
              <div className={styles.quickButtonsGrid}>
                {quickMessages.map((msg) => (
                  <button
                    key={msg.id}
                    onClick={() => handleQuickMessage(msg.text)}
                    className={styles.quickButton}
                  >
                    <span className={styles.quickButtonIcon}>{msg.icon}</span>
                    <span className={styles.quickButtonText}>{msg.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp Notice */}
            <div className={styles.whatsappNotice}>
              <svg className={styles.whatsappIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span className={styles.whatsappText}>
                Messages are sent via WhatsApp for fastest response
              </span>
            </div>
          </div>

          {/* Chat Footer */}
          <div className={styles.chatFooter}>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className={styles.messageInput}
              rows={1}
            />
            <button
              onClick={handleSendMessage}
              className={styles.sendButton}
              disabled={!message.trim()}
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.sendIcon}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>

          {/* Powered By */}
          <div className={styles.poweredBy}>
            <span>Powered by ARAT Travel AI Assistant</span>
          </div>
        </div>
      )}
    </>
  );
}
