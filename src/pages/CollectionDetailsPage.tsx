import React from 'react';
import { useParams } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/shop/ProductCard';
import { VenusSign } from '@/lib/venusMath';

const CollectionDetailsPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const { t } = useLanguage();
    const { products, loading } = useProducts();

    const sign = slug as VenusSign;
    const collectionProducts = products.filter(p => p.venus_signs.includes(sign));

    return (
        <div>
            {/* Hero */}
            <div className="h-[40vh] bg-secondary flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-serif capitalize mb-4 text-white drop-shadow-md">{sign}</h1>
                    <p className="text-xl text-white/90 font-medium">The Venus Collection</p>
                </div>
            </div>

            <div className="container py-16">
                <div className="max-w-2xl mx-auto text-center mb-12">
                    <p className="text-lg text-muted-foreground">
                        Curated pieces that resonate with the {sign} aesthetic.
                        Bold, expressive, and perfectly aligned with your cosmic energy.
                    </p>
                </div>

                {loading ? (
                    <div className="text-center py-20">{t('common.loading')}</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {collectionProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {!loading && collectionProducts.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        No products found in this collection yet.
                    </div>
                )}
            </div>
        </div>
    );
};

export default CollectionDetailsPage;
