import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Shirt, Box, Sparkles } from 'lucide-react';

// Simple bottom nav for mobile MVP
const Navigation = () => {
    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'var(--color-bg-card)',
            borderTop: '1px solid var(--border-color)',
            padding: '12px 24px',
            display: 'flex',
            justifyContent: 'space-around',
            zIndex: 100,
            maxWidth: '480px', // Match container
            margin: '0 auto', // Center it if on desktop view simulation
        }}>
            <NavLink to="/" className={({ isActive }) =>
                isActive ? 'flex flex-col items-center gap-2 text-accent' : 'flex flex-col items-center gap-2'
            } style={{ textDecoration: 'none', color: 'inherit' }}>
                <Shirt size={24} />
                <span className="text-sm">Wardrobe</span>
            </NavLink>

            <NavLink to="/outfit" className={({ isActive }) =>
                isActive ? 'flex flex-col items-center gap-2 text-accent' : 'flex flex-col items-center gap-2'
            } style={{ textDecoration: 'none', color: 'inherit' }}>
                <Sparkles size={24} />
                <span className="text-sm">Outfits</span>
            </NavLink>

            <NavLink to="/storage" className={({ isActive }) =>
                isActive ? 'flex flex-col items-center gap-2 text-accent' : 'flex flex-col items-center gap-2'
            } style={{ textDecoration: 'none', color: 'inherit' }}>
                <Box size={24} />
                <span className="text-sm">Storage</span>
            </NavLink>
        </nav>
    );
};

const Layout = () => {
    return (
        <div className="container">
            <main style={{ paddingBottom: '20px' }}>
                <Outlet />
            </main>
            <Navigation />
        </div>
    );
};

export default Layout;
