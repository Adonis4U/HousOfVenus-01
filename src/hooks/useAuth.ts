import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

interface User {
    id: string;
    email: string;
    name?: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signIn: (email: string) => Promise<void>;
    signOut: () => Promise<void>;
    signUp: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for persisted mock session
        const storedUser = localStorage.getItem('hov-mock-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signIn = async (email: string) => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockUser = { id: '123', email, name: 'Cosmic Traveler' };
        setUser(mockUser);
        localStorage.setItem('hov-mock-user', JSON.stringify(mockUser));
        setLoading(false);
    };

    const signUp = async (email: string) => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockUser = { id: '123', email, name: 'New Star' };
        setUser(mockUser);
        localStorage.setItem('hov-mock-user', JSON.stringify(mockUser));
        setLoading(false);
    };

    const signOut = async () => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        setUser(null);
        localStorage.removeItem('hov-mock-user');
        setLoading(false);
    };

    return (
        <AuthContext.Provider value= {{ user, loading, signIn, signOut, signUp }
}>
    { children }
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
