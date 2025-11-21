import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product } from '@/types/domain';

interface CartContextType {
    items: CartItem[];
    addItem: (product: Product, size: string) => void;
    removeItem: (productId: string, size: string) => void;
    updateQuantity: (productId: string, size: string, quantity: number) => void;
    clearCart: () => void;
    itemCount: number;
    subtotalEur: number;
    subtotalPln: number;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<CartItem[]>(() => {
        const saved = localStorage.getItem('hov-cart');
        return saved ? JSON.parse(saved) : [];
    });
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('hov-cart', JSON.stringify(items));
    }, [items]);

    const addItem = (product: Product, size: string) => {
        setItems(current => {
            const existing = current.find(item => item.product.id === product.id && item.size === size);
            if (existing) {
                return current.map(item =>
                    item.product.id === product.id && item.size === size
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...current, { product, quantity: 1, size }];
        });
        setIsOpen(true);
    };

    const removeItem = (productId: string, size: string) => {
        setItems(current => current.filter(item => !(item.product.id === productId && item.size === size)));
    };

    const updateQuantity = (productId: string, size: string, quantity: number) => {
        if (quantity < 1) {
            removeItem(productId, size);
            return;
        }
        setItems(current =>
            current.map(item =>
                item.product.id === productId && item.size === size
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const clearCart = () => setItems([]);

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalEur = items.reduce((sum, item) => sum + (item.product.price_eur * item.quantity), 0);
    const subtotalPln = items.reduce((sum, item) => sum + (item.product.price_pln * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            items, addItem, removeItem, updateQuantity, clearCart,
            itemCount, subtotalEur, subtotalPln,
            isOpen, setIsOpen
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
