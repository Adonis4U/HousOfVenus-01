import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/shop/ProductCard';
import { VenusSign } from '@/lib/venusMath';
import { Button } from '@/components/ui/button';

const SIGNS: VenusSign[] = [
    'aries', 'taurus', 'gemini', 'cancer',
    'leo', 'virgo', 'libra', 'scorpio',
    'sagittarius', 'capricorn', 'aquarius', 'pisces'
];

const ShopPage = () => {
    const { t } = useLanguage();
    const { products, loading } = useProducts();
    const [selectedSign, setSelectedSign] = useState<VenusSign | null>(null);

    const filteredProducts = selectedSign
        ? products.filter(p => p.venus_signs.includes(selectedSign))
        : products;

    return (
        <div className="container py-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h1 className="text-4xl font-serif mb-2">{t('nav.shop')}</h1>
                    <p className="text-muted-foreground">
                        Curated fashion for your cosmic energy.
                    </p>
                </div>

                {/* Simple Filter */}
                <div className="flex gap-2 overflow-x-auto pb-2 max-w-full no-scrollbar">
                    <Button
                        variant={selectedSign === null ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedSign(null)}
                    >
                        All
                    </Button>
                    {SIGNS.map(sign => (
                        <Button
                            key={sign}
                            variant={selectedSign === sign ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedSign(sign === selectedSign ? null : sign)}
                            className="capitalize"
                        >
                            {sign}
                        </Button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20">{t('common.loading')}</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}

            {!loading && filteredProducts.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                    No products found for this filter.
                </div>
            )}
        </div>
    );
};

export default ShopPage;
