import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const NotFoundPage = () => {
    return (
        <div className="container py-20 text-center">
            <h1 className="text-6xl font-serif mb-4">404</h1>
            <p className="text-xl text-muted-foreground mb-8">Page not found in this galaxy.</p>
            <Link to="/">
                <Button>Return Home</Button>
            </Link>
        </div>
    );
};

export default NotFoundPage;
