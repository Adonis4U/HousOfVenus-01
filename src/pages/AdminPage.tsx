import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const AdminPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Simple mock protection
    if (!user) {
        return (
            <div className="container py-20 text-center">
                <h1 className="text-2xl font-serif mb-4">Access Denied</h1>
                <p className="mb-4">You must be logged in to view this page.</p>
                <Button onClick={() => navigate('/login')}>Login</Button>
            </div>
        );
    }

    return (
        <div className="container py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-serif">Admin Dashboard</h1>
                <div className="text-sm text-muted-foreground">
                    Logged in as {user.email}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stats Cards */}
                <div className="bg-card border p-6 rounded-lg">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Orders</h3>
                    <p className="text-3xl font-bold">124</p>
                </div>
                <div className="bg-card border p-6 rounded-lg">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Revenue</h3>
                    <p className="text-3xl font-bold">€12,450</p>
                </div>
                <div className="bg-card border p-6 rounded-lg">
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Active Users</h3>
                    <p className="text-3xl font-bold">1,203</p>
                </div>

                {/* Recent Activity */}
                <div className="bg-card border p-6 rounded-lg md:col-span-2">
                    <h3 className="text-xl font-serif mb-4">Recent Orders</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex justify-between items-center border-b pb-2 last:border-0">
                                <div>
                                    <p className="font-medium">Order #{1000 + i}</p>
                                    <p className="text-sm text-muted-foreground">2 items • €145.00</p>
                                </div>
                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                    Processing
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-card border p-6 rounded-lg">
                    <h3 className="text-xl font-serif mb-4">Quick Actions</h3>
                    <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start">Add New Product</Button>
                        <Button variant="outline" className="w-full justify-start">Manage Collections</Button>
                        <Button variant="outline" className="w-full justify-start">View Customers</Button>
                        <Button variant="outline" className="w-full justify-start">Settings</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
