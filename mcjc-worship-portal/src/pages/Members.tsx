import React from 'react';
import { useBolt } from '../hooks/useBolt';
import MemberCard from '../components/MemberCard';

const Members: React.FC = () => {
    const { members, loading, error } = useBolt();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error loading members: {error.message}</div>;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Members</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {members.map(member => (
                    <MemberCard key={member.id} member={member} />
                ))}
            </div>
        </div>
    );
};

export default Members;