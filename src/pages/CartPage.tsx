import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Trash2, ArrowRight } from 'lucide-react';

const CartPage = () => {
    const { t, language } = useLanguage();
    const { items, removeItem, updateQuantity, subtotalEur, subtotalPln } = useCart();

    const subtotal = language === 'en' ? `€${subtotalEur}` : `${subtotalPln} PLN`;

    if (items.length === 0) {
        return (
            <div className="container py-20 text-center">
                <h1 className="text-3xl font-serif mb-4">{t('common.cart')}</h1>
                <p className="text-muted-foreground mb-8">Your cart is empty.</p>
                <Link to="/shop">
                    <Button>Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-10">
            <h1 className="text-3xl font-serif mb-8">{t('common.cart')}</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => {
                        const name = language === 'en' ? item.product.name_en : item.product.name_pl;
                        const price = language === 'en' ? `€${item.product.price_eur}` : `${item.product.price_pln} PLN`;

                        return (
                            <div key={`${item.product.id}-${item.size}`} className="flex gap-4 py-4 border-b">
                                <div className="w-24 h-32 bg-muted rounded-md overflow-hidden shrink-0">
                                    <img src={item.product.images[0]} alt={name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-2">
                                        <h3 className="font-medium">
                                            <Link to={`/product/${item.product.id}`} className="hover:underline">{name}</Link>
                                        </h3>
                                        <p className="font-medium">{price}</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-4">Size: {item.size}</p>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border rounded-md">
                                            <button
                                                className="px-3 py-1 hover:bg-secondary"
                                                onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                                            >-</button>
                                            <span className="px-3 py-1 min-w-[2rem] text-center">{item.quantity}</span>
                                            <button
                                                className="px-3 py-1 hover:bg-secondary"
                                                onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                                            >+</button>
                                        </div>
                                        <button
                                            className="text-muted-foreground hover:text-destructive transition-colors"
                                            onClick={() => removeItem(item.product.id, item.size)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Summary */}
                <div className="bg-card border p-6 rounded-lg h-fit">
                    <h3 className="font-serif text-xl mb-6">Order Summary</h3>
                    <div className="flex justify-between mb-4 text-lg font-medium">
                        <span>Subtotal</span>
                        <span>{subtotal}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">
                        Shipping and taxes calculated at checkout.
                    </p>
                    <Link to="/checkout">
                        <Button className="w-full" size="lg">
                            Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
