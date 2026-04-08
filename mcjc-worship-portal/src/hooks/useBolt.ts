import { useEffect, useState } from 'react';
import { fetchData, createData, updateData, deleteData } from '../lib/api';
import { DataType } from '../types';

const useBolt = () => {
    const [data, setData] = useState<DataType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await fetchData();
                setData(result);
            } catch (err) {
                setError('Failed to fetch data');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const createItem = async (item: DataType) => {
        try {
            const newItem = await createData(item);
            setData((prevData) => [...prevData, newItem]);
        } catch (err) {
            setError('Failed to create item');
        }
    };

    const updateItem = async (id: string, updatedItem: DataType) => {
        try {
            const result = await updateData(id, updatedItem);
            setData((prevData) =>
                prevData.map((item) => (item.id === id ? result : item))
            );
        } catch (err) {
            setError('Failed to update item');
        }
    };

    const deleteItem = async (id: string) => {
        try {
            await deleteData(id);
            setData((prevData) => prevData.filter((item) => item.id !== id));
        } catch (err) {
            setError('Failed to delete item');
        }
    };

    return { data, loading, error, createItem, updateItem, deleteItem };
};

export default useBolt;