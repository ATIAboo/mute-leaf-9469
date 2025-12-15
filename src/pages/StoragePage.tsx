import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storageService';
import { StorageLocation, ClothingItem } from '../types';
import { Box, Plus, Trash2 } from 'lucide-react';

export const StoragePage = () => {
    const [locations, setLocations] = useState<StorageLocation[]>([]);
    const [items, setItems] = useState<ClothingItem[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [newLocName, setNewLocName] = useState('');
    const [newLocDesc, setNewLocDesc] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setLocations(StorageService.getLocations());
        setItems(StorageService.getItems());
    };

    const handleAddLocation = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newLocName) return;

        StorageService.addLocation({
            id: Date.now().toString(),
            name: newLocName,
            description: newLocDesc
        });

        setNewLocName('');
        setNewLocDesc('');
        setIsAdding(false);
        loadData();
    };

    const getItemsInLocation = (locId: string) => {
        return items.filter(i => i.locationId === locId).length;
    };

    return (
        <div style={{ padding: '20px' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
                <h1 className="text-xl">Storage Locations</h1>
                <button
                    className="btn btn-icon"
                    onClick={() => setIsAdding(!isAdding)}
                    style={{ backgroundColor: isAdding ? 'var(--color-bg-card)' : 'var(--color-accent)', color: isAdding ? 'white' : '#0f172a' }}
                >
                    <Plus size={24} style={{ transform: isAdding ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
            </div>

            {isAdding && (
                <div className="card" style={{ marginBottom: '24px' }}>
                    <h3 className="text-lg" style={{ marginBottom: '12px' }}>New Location</h3>
                    <form onSubmit={handleAddLocation} className="flex flex-col gap-4">
                        <input
                            placeholder="Location Name (e.g. Guest Closet)"
                            value={newLocName}
                            onChange={e => setNewLocName(e.target.value)}
                            autoFocus
                        />
                        <input
                            placeholder="Description (Optional)"
                            value={newLocDesc}
                            onChange={e => setNewLocDesc(e.target.value)}
                        />
                        <button type="submit" className="btn">Add Location</button>
                    </form>
                </div>
            )}

            <div className="flex flex-col gap-2">
                {locations.map(loc => (
                    <div key={loc.id} className="card flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div style={{
                                padding: '10px',
                                backgroundColor: 'rgba(255,255,255,0.05)',
                                borderRadius: 'var(--radius-sm)',
                                color: 'var(--color-accent)'
                            }}>
                                <Box size={20} />
                            </div>
                            <div>
                                <div style={{ fontWeight: 600 }}>{loc.name}</div>
                                <div className="text-sm" style={{ color: 'var(--color-secondary)' }}>
                                    {getItemsInLocation(loc.id)} items • {loc.description || 'No description'}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
