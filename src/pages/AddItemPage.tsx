import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/storageService';
import { Category, StorageLocation } from '../types';
import { Camera, Save } from 'lucide-react';

const CATEGORIES: Category[] = ['Top', 'Bottom', 'Shoes', 'Accessory', 'Outerwear'];

export const AddItemPage = () => {
    const navigate = useNavigate();
    const [locations, setLocations] = useState<StorageLocation[]>([]);

    // Form state
    const [image, setImage] = useState<string>('');
    const [category, setCategory] = useState<Category>('Top');
    const [locationId, setLocationId] = useState<string>('');
    const [tags, setTags] = useState<string>('');

    useEffect(() => {
        const locs = StorageService.getLocations();
        setLocations(locs);
        if (locs.length > 0) setLocationId(locs[0].id);
    }, []);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!image) {
            alert('Please add an image');
            return;
        }

        const newItem = {
            id: Date.now().toString(),
            image,
            category,
            locationId,
            tags: tags.split(',').map(t => t.trim()).filter(Boolean),
            createdAt: Date.now()
        };

        StorageService.saveItem(newItem);
        navigate('/');
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1 className="text-xl" style={{ marginBottom: '24px' }}>Add New Item</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Image Upload */}
                <div
                    onClick={() => document.getElementById('imageInput')?.click()}
                    style={{
                        height: '200px',
                        border: '2px dashed var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        backgroundColor: image ? 'transparent' : 'rgba(255,255,255,0.05)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {image ? (
                        <img src={image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    ) : (
                        <>
                            <Camera size={48} color="var(--color-secondary)" />
                            <span style={{ marginTop: '12px', color: 'var(--color-secondary)' }}>Tap to take photo</span>
                        </>
                    )}
                    <input
                        id="imageInput"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                    />
                </div>

                {/* Category */}
                <div>
                    <label>Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value as Category)}>
                        {CATEGORIES.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                {/* Location */}
                <div>
                    <label>Storage Location</label>
                    <select value={locationId} onChange={e => setLocationId(e.target.value)}>
                        {locations.map(l => (
                            <option key={l.id} value={l.id}>{l.name}</option>
                        ))}
                    </select>
                </div>

                {/* Tags */}
                <div>
                    <label>Tags (comma separated)</label>
                    <input
                        type="text"
                        placeholder="e.g. casual, summer, office"
                        value={tags}
                        onChange={e => setTags(e.target.value)}
                    />
                </div>

                <button type="submit" className="btn" style={{ marginTop: '12px' }}>
                    <Save size={20} style={{ marginRight: '8px' }} />
                    Save to Wardrobe
                </button>
            </form>
        </div>
    );
};
