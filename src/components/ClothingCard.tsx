import React from 'react';
import { ClothingItem } from '../types';
import { StorageService } from '../services/storageService';
import { MapPin } from 'lucide-react';

interface Props {
    item: ClothingItem;
}

const ClothingCard: React.FC<Props> = ({ item }) => {
    return (
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{
                height: '140px',
                backgroundColor: '#334155',
                backgroundImage: `url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }} />
            <div style={{ padding: '12px' }}>
                <span style={{
                    display: 'inline-block',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(56, 189, 248, 0.1)',
                    color: 'var(--color-accent)',
                    fontSize: '12px',
                    fontWeight: 600,
                    marginBottom: '8px'
                }}>
                    {item.category}
                </span>

                <div className="flex items-center gap-2" style={{ color: 'var(--color-secondary)', fontSize: '12px' }}>
                    <MapPin size={12} />
                    <span>{StorageService.getLocationName(item.locationId)}</span>
                </div>
            </div>
        </div>
    );
};

export default ClothingCard;
