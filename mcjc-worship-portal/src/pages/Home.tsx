import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <h1 className="text-4xl font-bold mb-4">Welcome to the MCJC Worship Team Portal</h1>
            <p className="text-lg mb-8">Manage your worship team activities, schedules, and setlists all in one place.</p>
            <div className="flex space-x-4">
                <a href="/members" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">View Members</a>
                <a href="/sets" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Manage Setlists</a>
                <a href="/settings" className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">Settings</a>
            </div>
        </div>
    );
};

export default Home;