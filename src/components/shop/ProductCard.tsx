import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types/domain';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    const { language } = useLanguage();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { addItem } = useCart();

    const isLiked = isInWishlist(product.id);
    const name = language === 'en' ? product.name_en : product.name_pl;
    const price = language === 'en' ? `€${product.price_eur}` : `${product.price_pln} PLN`;

    return (
        <div className="group relative bg-card rounded-lg overflow-hidden border transition-all hover:shadow-md">
            {/* Image */}
            <div className="aspect-[3/4] overflow-hidden bg-muted relative">
                <img
                    src={product.images[0]}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Quick Actions Overlay */}
                <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                        size="icon"
                        variant="secondary"
                        className={cn("rounded-full h-8 w-8", isLiked && "text-red-500")}
                        onClick={(e) => {
                            e.preventDefault();
                            toggleWishlist(product.id);
                        }}
                    >
                        <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
                    </Button>
                </div>

                {/* Add to Cart Overlay (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <Button
                        className="w-full shadow-lg"
                        onClick={(e) => {
                            e.preventDefault();
                            addItem(product, product.sizes[0]); // Default size for quick add
                        }}
                    >
                        <ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart
                    </Button>
                </div>
            </div>

            {/* Info */}
            <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="font-serif font-medium truncate pr-2">
                        <Link to={`/product/${product.id}`} className="hover:underline">
                            {name}
                        </Link>
                    </h3>
                    <span className="font-medium text-sm">{price}</span>
                </div>
                <div className="flex gap-1 mt-2">
                    {product.venus_signs.slice(0, 3).map(sign => (
                        <span key={sign} className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-secondary rounded text-muted-foreground">
                            {sign}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};
