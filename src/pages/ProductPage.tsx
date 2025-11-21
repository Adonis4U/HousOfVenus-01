import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useVenusProfile } from '@/contexts/VenusProfileContext';
import { useProducts } from '@/hooks/useProducts';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingBag, ArrowLeft, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const ProductPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t, language } = useLanguage();
    const { products, loading } = useProducts();
    const { addItem } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { profile } = useVenusProfile();

    const [selectedSize, setSelectedSize] = useState<string>('');

    const product = products.find(p => p.id === id);
    const isLiked = product ? isInWishlist(product.id) : false;

    useEffect(() => {
        if (product && product.sizes.length > 0 && !selectedSize) {
            setSelectedSize(product.sizes[0]);
        }
    }, [product, selectedSize]);

    if (loading) return <div className="container py-20 text-center">{t('common.loading')}</div>;
    if (!product) return <div className="container py-20 text-center">Product not found</div>;

    const name = language === 'en' ? product.name_en : product.name_pl;
    const description = language === 'en' ? product.description_en : product.description_pl;
    const price = language === 'en' ? `€${product.price_eur}` : `${product.price_pln} PLN`;

    const isVenusMatch = profile && product.venus_signs.includes(profile.sign);

    return (
        <div className="container py-10 animate-in fade-in duration-500">
            <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 pl-0 hover:pl-2 transition-all">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Gallery */}
                <div className="space-y-4">
                    <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                        <img
                            src={product.images[0]}
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {product.images.map((img, i) => (
                            <div key={i} className="aspect-square bg-muted rounded-md overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary">
                                <img src={img} alt="" className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Details */}
                <div>
                    <div className="mb-2 flex gap-2">
                        {product.venus_signs.map(sign => (
                            <span key={sign} className="text-xs uppercase tracking-wider px-2 py-1 bg-secondary rounded text-muted-foreground">
                                {sign}
                            </span>
                        ))}
                    </div>

                    <h1 className="text-4xl font-serif mb-4">{name}</h1>
                    <p className="text-2xl font-medium mb-6">{price}</p>

                    {isVenusMatch && (
                        <div className="mb-6 p-4 bg-venus/10 border border-venus/20 rounded-lg flex items-start gap-3">
                            <Star className="h-5 w-5 text-venus shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-medium text-venus">Cosmic Match!</h4>
                                <p className="text-sm text-muted-foreground">
                                    This piece resonates perfectly with your Venus in {profile.sign}.
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="prose dark:prose-invert mb-8">
                        <p>{description}</p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Size</label>
                            <div className="flex flex-wrap gap-2">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={cn(
                                            "w-12 h-12 rounded-md border flex items-center justify-center transition-all",
                                            selectedSize === size
                                                ? "border-primary bg-primary text-primary-foreground"
                                                : "hover:border-primary"
                                        )}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button
                                size="lg"
                                className="flex-1"
                                onClick={() => addItem(product, selectedSize)}
                            >
                                <ShoppingBag className="mr-2 h-5 w-5" /> {t('shop.add_to_cart')}
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className={cn(isLiked && "text-red-500 border-red-200 bg-red-50 dark:bg-red-950/20")}
                                onClick={() => toggleWishlist(product.id)}
                            >
                                <Heart className={cn("h-5 w-5", isLiked && "fill-current")} />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
