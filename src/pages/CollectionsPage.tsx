import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { VenusSign } from '@/lib/venusMath';

const SIGNS: VenusSign[] = [
    'aries', 'taurus', 'gemini', 'cancer',
    'leo', 'virgo', 'libra', 'scorpio',
    'sagittarius', 'capricorn', 'aquarius', 'pisces'
];

const CollectionsPage = () => {
    const { t } = useLanguage();

    return (
        <div className="container py-10">
            <h1 className="text-4xl font-serif mb-8 text-center">{t('nav.collections')}</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {SIGNS.map(sign => (
                    <Link key={sign} to={`/collections/${sign}`} className="group block">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted mb-3">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                            <div className="absolute bottom-4 left-4 z-20 text-white">
                                <h3 className="text-2xl font-serif capitalize">{sign}</h3>
                                <p className="text-sm opacity-80 group-hover:opacity-100 transition-opacity">View Collection</p>
                            </div>
                            {/* Placeholder for collection image */}
                            <div className="w-full h-full bg-secondary group-hover:scale-105 transition-transform duration-500" />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CollectionsPage;
