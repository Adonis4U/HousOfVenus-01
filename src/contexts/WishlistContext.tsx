import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/types/domain';

interface WishlistContextType {
    items: string[]; // Store Product IDs
    toggleWishlist: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<string[]>(() => {
        const saved = localStorage.getItem('hov-wishlist');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('hov-wishlist', JSON.stringify(items));
    }, [items]);

    const toggleWishlist = (productId: string) => {
        setItems(current => {
            if (current.includes(productId)) {
                return current.filter(id => id !== productId);
            }
            return [...current, productId];
        });
    };

    const isInWishlist = (productId: string) => items.includes(productId);

    return (
        <WishlistContext.Provider value={{ items, toggleWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
