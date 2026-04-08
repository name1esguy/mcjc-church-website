import React from 'react';

interface MemberCardProps {
    name: string;
    role: string;
    availability: string;
    status: 'active' | 'inactive';
}

const MemberCard: React.FC<MemberCardProps> = ({ name, role, availability, status }) => {
    return (
        <div className={`p-4 border rounded-lg shadow-md ${status === 'active' ? 'bg-green-100' : 'bg-red-100'}`}>
            <h2 className="text-xl font-bold">{name}</h2>
            <p className="text-gray-700">{role}</p>
            <p className="text-gray-500">Availability: {availability}</p>
            <p className={`font-semibold ${status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                Status: {status.charAt(0).toUpperCase() + status.slice(1)}
            </p>
        </div>
    );
};

export default MemberCard;