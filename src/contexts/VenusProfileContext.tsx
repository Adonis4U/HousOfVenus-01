import React, { createContext, useContext, useState, ReactNode } from 'react';
import { VenusSign, VenusSignResult } from '@/lib/venusMath';

interface VenusProfile {
    sign: VenusSign;
    result: VenusSignResult;
    calculatedAt: Date;
}

interface VenusProfileContextType {
    profile: VenusProfile | null;
    setProfile: (profile: VenusProfile | null) => void;
    clearProfile: () => void;
}

const VenusProfileContext = createContext<VenusProfileContextType | undefined>(undefined);

export const VenusProfileProvider = ({ children }: { children: ReactNode }) => {
    const [profile, setProfileState] = useState<VenusProfile | null>(() => {
        const saved = localStorage.getItem('hov-venus-profile');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                return {
                    ...parsed,
                    calculatedAt: new Date(parsed.calculatedAt)
                };
            } catch (e) {
                return null;
            }
        }
        return null;
    });

    const setProfile = (newProfile: VenusProfile | null) => {
        setProfileState(newProfile);
        if (newProfile) {
            localStorage.setItem('hov-venus-profile', JSON.stringify(newProfile));
        } else {
            localStorage.removeItem('hov-venus-profile');
        }
    };

    const clearProfile = () => setProfile(null);

    return (
        <VenusProfileContext.Provider value={{ profile, setProfile, clearProfile }}>
            {children}
        </VenusProfileContext.Provider>
    );
};

export const useVenusProfile = () => {
    const context = useContext(VenusProfileContext);
    if (context === undefined) {
        throw new Error('useVenusProfile must be used within a VenusProfileProvider');
    }
    return context;
};
