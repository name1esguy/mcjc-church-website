import React, { useState, useEffect } from 'react';
import { fetchSetlists, createSetlist, deleteSetlist } from '../lib/api';
import { Setlist } from '../types';

const SetlistManager: React.FC = () => {
    const [setlists, setSetlists] = useState<Setlist[]>([]);
    const [newSetlistName, setNewSetlistName] = useState('');

    useEffect(() => {
        const loadSetlists = async () => {
            const fetchedSetlists = await fetchSetlists();
            setSetlists(fetchedSetlists);
        };
        loadSetlists();
    }, []);

    const handleCreateSetlist = async () => {
        if (newSetlistName.trim()) {
            const createdSetlist = await createSetlist(newSetlistName);
            setSetlists([...setlists, createdSetlist]);
            setNewSetlistName('');
        }
    };

    const handleDeleteSetlist = async (id: string) => {
        await deleteSetlist(id);
        setSetlists(setlists.filter(setlist => setlist.id !== id));
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Setlist Manager</h2>
            <input
                type="text"
                value={newSetlistName}
                onChange={(e) => setNewSetlistName(e.target.value)}
                placeholder="New Setlist Name"
                className="border p-2 mb-4"
            />
            <button onClick={handleCreateSetlist} className="bg-blue-500 text-white p-2">
                Create Setlist
            </button>
            <ul className="mt-4">
                {setlists.map(setlist => (
                    <li key={setlist.id} className="flex justify-between items-center mb-2">
                        <span>{setlist.name}</span>
                        <button onClick={() => handleDeleteSetlist(setlist.id)} className="text-red-500">
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SetlistManager;