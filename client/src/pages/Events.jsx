import React, { useEffect, useState } from 'react';
import Event from '../components/Event';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetch('/api/events')
            .then((res) => res.json())
            .then((data) => {
                setEvents(data);
                setLoading(false);
                console.log('Fetched events:', data);
            })
            .catch((err) => {
                console.error('Failed to fetch events:', err);
                setLoading(false);
            });
    }, []);

    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div>Loading events...</div>;

    return (
        <div className='events-container'>
            <h2>Events</h2>
            <input
                type="text"
                placeholder="Search events..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ marginBottom: '1rem', padding: '0.5rem', width: '100%' }}
            />
            {filteredEvents.length === 0 ? (
                <div>No events found.</div>
            ) : (
                filteredEvents.map((event) =>
                    <Event
                        key={event.id}
                        id={event.id}
                        title={event.title}
                        date={event.date}
                        time={event.time}
                        image={event.image}
                    />
                )
            )}
        </div>
    );
};

export default Events;