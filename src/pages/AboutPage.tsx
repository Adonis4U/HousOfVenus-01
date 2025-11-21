import React from 'react';

const AboutPage = () => {
    return (
        <div className="container py-10 max-w-3xl">
            <h1 className="text-4xl font-serif mb-8 text-center">About House of Venus</h1>
            <div className="prose dark:prose-invert mx-auto">
                <p className="lead text-xl text-center mb-8">
                    Where the cosmos meets couture. We believe that fashion is a reflection of your celestial blueprint.
                </p>
                <p>
                    House of Venus was born from a desire to merge the ancient wisdom of astrology with modern aesthetics.
                    We understand that your Venus sign—the placement of the planet of love and beauty at your time of birth—
                    dictates not just how you love, but what you love.
                </p>
                <p>
                    Our collections are carefully curated to resonate with the elemental energies of the zodiac.
                    Whether you are a fiery Aries needing bold statement pieces, or an earthy Taurus craving luxury and comfort,
                    we have something that speaks to your soul.
                </p>
                <div className="my-8 aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop"
                        alt="Studio"
                        className="w-full h-full object-cover"
                    />
                </div>
                <h2>Our Mission</h2>
                <p>
                    To empower individuals to express their authentic cosmic selves through fashion.
                    We strive for sustainability, inclusivity, and magical experiences in every garment.
                </p>
            </div>
        </div>
    );
};

export default AboutPage;
