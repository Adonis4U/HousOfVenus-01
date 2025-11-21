import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useVenusProfile } from '@/contexts/VenusProfileContext';
import { Button } from '@/components/ui/button';
import { LogOut, User, Star } from 'lucide-react';

const AccountPage = () => {
    const { user, signOut } = useAuth();
    const { profile } = useVenusProfile();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate('/login');
    };

    if (!user) {
        return (
            <div className="container py-20 text-center">
                <p>Please sign in to view your account.</p>
                <Button onClick={() => navigate('/login')} className="mt-4">Sign In</Button>
            </div>
        );
    }

    return (
        <div className="container py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-serif">My Account</h1>
                <Button variant="outline" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" /> Sign Out
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Profile Info */}
                <div className="bg-card border p-6 rounded-lg">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                            <User className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div>
                            <h2 className="text-xl font-medium">{user.name || 'Cosmic Traveler'}</h2>
                            <p className="text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                </div>

                {/* Venus Profile */}
                <div className="bg-card border p-6 rounded-lg">
                    <div className="flex items-center gap-2 mb-4">
                        <Star className="h-5 w-5 text-venus" />
                        <h2 className="text-xl font-serif">Venus Profile</h2>
                    </div>

                    {profile ? (
                        <div>
                            <p className="text-lg mb-2">Your Venus is in <span className="font-medium capitalize text-venus">{profile.sign}</span></p>
                            <p className="text-sm text-muted-foreground mb-4">
                                {profile.result.keywords.join(' • ')}
                            </p>
                            <Button variant="link" className="p-0 h-auto" onClick={() => navigate('/venus-calculator')}>
                                View Full Analysis
                            </Button>
                        </div>
                    ) : (
                        <div>
                            <p className="text-muted-foreground mb-4">You haven't calculated your Venus sign yet.</p>
                            <Button onClick={() => navigate('/venus-calculator')}>
                                Calculate Now
                            </Button>
                        </div>
                    )}
                </div>

                {/* Order History Placeholder */}
                <div className="bg-card border p-6 rounded-lg md:col-span-2">
                    <h2 className="text-xl font-serif mb-4">Order History</h2>
                    <p className="text-muted-foreground">No orders found.</p>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;
