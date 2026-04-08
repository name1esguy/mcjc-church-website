import React from 'react';

const ScheduleCalendar: React.FC = () => {
    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Upcoming Events</h2>
            {/* Calendar component will be implemented here */}
            <div className="border rounded-lg p-4">
                <p>No events scheduled yet.</p>
            </div>
        </div>
    );
};

export default ScheduleCalendar;