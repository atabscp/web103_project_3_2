import React from 'react';

const EventDetail = ({ event }) => {
    if (!event) {
        return <div>No event data available.</div>;
    }

    return (
        <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '2rem',
            padding: '2rem',
            maxWidth: '800px',
            margin: '0 auto'
        }}>
            <div style={{ flex: '1' }}>
                <img
                    src={event.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                    alt={event.title}
                    style={{ width: '100%', borderRadius: '8px', objectFit: 'cover' }}
                />
            </div>
            <div style={{ flex: '2' }}>
                <h2>{event.title}</h2>
                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Location:</strong> {event.location}</p>
                <p>{event.description}</p>
            </div>
        </div>
    );
};

export default EventDetail;