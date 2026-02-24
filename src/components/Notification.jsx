import React from 'react';
import { useNotification } from '../context/NotificationContext';

const Notification = () => {
    const { notification } = useNotification();

    if (!notification) return null;

    const styles = {
        padding: '10px 20px',
        borderRadius: '5px',
        marginBottom: '10px',
        color: 'white',
        backgroundColor: notification.type === 'error' ? '#f44336' : '#4CAF50',
        position: 'fixed',
        top: '20px',
        right: '20px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        zIndex: 1000,
        transition: 'all 0.3s ease'
    };

    return (
        <div style={styles}>
            {notification.message}
        </div>
    );
};

export default Notification;
