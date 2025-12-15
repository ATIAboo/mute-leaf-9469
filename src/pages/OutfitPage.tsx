import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storageService';
import { ClothingItem } from '../types';
import { RefreshCw, Sparkles } from 'lucide-react';
import ClothingCard from '../components/ClothingCard';

export const OutfitPage = () => {
    const [top, setTop] = useState<ClothingItem | null>(null);
    const [bottom, setBottom] = useState<ClothingItem | null>(null);
    const [hasItems, setHasItems] = useState(false);

    useEffect(() => {
        const items = StorageService.getItems();
        setHasItems(items.length > 0);
        if (items.length > 0) {
            generateOutfit();
        }
    }, []);

    const generateOutfit = () => {
        const items = StorageService.getItems();
        const tops = items.filter(i => i.category === 'Top' || i.category === 'Outerwear');
        const bottoms = items.filter(i => i.category === 'Bottom');

        if (tops.length > 0) {
            setTop(tops[Math.floor(Math.random() * tops.length)]);
        }
        if (bottoms.length > 0) {
            setBottom(bottoms[Math.floor(Math.random() * bottoms.length)]);
        }
    };

    if (!hasItems) {
        return (
            <div style={{ padding: '20px', textAlign: 'center', marginTop: '100px' }}>
                <p style={{ color: 'var(--color-secondary)' }}>Add some tops and bottoms to get outfit suggestions!</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
                <h1 className="text-xl">Outfit Suggestion</h1>
                <button
                    onClick={generateOutfit}
                    className="btn btn-icon"
                    style={{ backgroundColor: 'var(--color-accent)', color: '#0f172a' }}
                >
                    <RefreshCw size={24} />
                </button>
            </div>

            <div className="flex flex-col gap-4">
                <div style={{ textAlign: 'center', marginBottom: '8px' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        backgroundColor: 'rgba(56, 189, 248, 0.1)',
                        color: 'var(--color-accent)'
                    }}>
                        <Sparkles size={16} />
                        <span className="text-sm font-semibold">Today's Pick</span>
                    </div>
                </div>

                {top && (
                    <div style={{ position: 'relative' }}>
                        <span style={{
                            position: 'absolute',
                            top: '10px',
                            left: '10px',
                            zIndex: 10,
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontSize: '12px'
                        }}>Top</span>
                        <ClothingCard item={top} />
                    </div>
                )}

                {bottom && (
                    <div style={{ position: 'relative' }}>
                        <span style={{
                            position: 'absolute',
                            top: '10px',
                            left: '10px',
                            zIndex: 10,
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontSize: '12px'
                        }}>Bottom</span>
                        <ClothingCard item={bottom} />
                    </div>
                )}

                {(!top && !bottom) && (
                    <p style={{ textAlign: 'center', color: 'var(--color-secondary)' }}>
                        couldn't find matching items.
                    </p>
                )}
            </div>
        </div>
    );
};
