import React from 'react';
import { StorageService } from '../services/storageService';
import { ClothingItem } from '../types';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import ClothingCard from '../components/ClothingCard';

export const WardrobePage = () => {
    const [items, setItems] = React.useState<ClothingItem[]>([]);

    React.useEffect(() => {
        setItems(StorageService.getItems());
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
                <h1 className="text-xl">My Wardrobe</h1>
                <Link to="/add" className="btn btn-icon" style={{ backgroundColor: 'var(--color-accent)', color: '#0f172a' }}>
                    <Plus size={24} />
                </Link>
            </div>

            {items.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--color-secondary)', marginTop: '50px' }}>
                    <p>No items yet.</p>
                    <p className="text-sm">Add your first clothing item!</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {items.map(item => (
                        <ClothingCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
};
