import { ClothingItem, StorageLocation } from '../types';

const ITEMS_KEY = 'wardrobe_items';
const LOCATIONS_KEY = 'wardrobe_locations';

const defaultLocations: StorageLocation[] = [
    { id: '1', name: 'Bedroom Closet', description: 'Main wardrobe' },
    { id: '2', name: 'Shoe Rack', description: 'By the entrance' },
    { id: '3', name: 'Under Bed Storage', description: 'Winter clothes' },
];

export const StorageService = {
    // Items
    getItems: (): ClothingItem[] => {
        const data = localStorage.getItem(ITEMS_KEY);
        return data ? JSON.parse(data) : [];
    },

    saveItem: (item: ClothingItem) => {
        const items = StorageService.getItems();
        items.push(item);
        localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    },

    deleteItem: (id: string) => {
        const items = StorageService.getItems().filter(i => i.id !== id);
        localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    },

    // Locations
    getLocations: (): StorageLocation[] => {
        const data = localStorage.getItem(LOCATIONS_KEY);
        if (!data) {
            // Initialize defaults if empty
            localStorage.setItem(LOCATIONS_KEY, JSON.stringify(defaultLocations));
            return defaultLocations;
        }
        return JSON.parse(data);
    },

    addLocation: (location: StorageLocation) => {
        const locations = StorageService.getLocations();
        locations.push(location);
        localStorage.setItem(LOCATIONS_KEY, JSON.stringify(locations));
    },

    getLocationName: (id: string): string => {
        const locs = StorageService.getLocations();
        return locs.find(l => l.id === id)?.name || 'Unknown Location';
    }
};
