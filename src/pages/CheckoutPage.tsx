import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

const CheckoutPage = () => {
    const { t, language } = useLanguage();
    const { items, subtotalEur, subtotalPln, clearCart } = useCart();
    const [step, setStep] = useState<'details' | 'success'>('details');

    const subtotal = language === 'en' ? `€${subtotalEur}` : `${subtotalPln} PLN`;

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate order placement
        setTimeout(() => {
            setStep('success');
            clearCart();
        }, 1000);
    };

    if (step === 'success') {
        return (
            <div className="container py-20 text-center max-w-md">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h1 className="text-3xl font-serif mb-4">Order Confirmed!</h1>
                <p className="text-muted-foreground mb-8">
                    Thank you for your order. The stars are aligning for your delivery.
                </p>
                <Button onClick={() => window.location.href = '/'}>Return Home</Button>
            </div>
        );
    }

    return (
        <div className="container py-10 max-w-4xl">
            <h1 className="text-3xl font-serif mb-8">Checkout</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Form */}
                <div>
                    <form onSubmit={handlePlaceOrder} className="space-y-6">
                        <div>
                            <h3 className="font-medium mb-4">Contact Information</h3>
                            <div className="space-y-4">
                                <input type="email" placeholder="Email" required className="w-full p-3 border rounded-md bg-background" />
                            </div>
                        </div>

                        <div>
                            <h3 className="font-medium mb-4">Shipping Address</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name" required className="w-full p-3 border rounded-md bg-background" />
                                <input type="text" placeholder="Last Name" required className="w-full p-3 border rounded-md bg-background" />
                                <input type="text" placeholder="Address" required className="col-span-2 w-full p-3 border rounded-md bg-background" />
                                <input type="text" placeholder="City" required className="w-full p-3 border rounded-md bg-background" />
                                <input type="text" placeholder="Postal Code" required className="w-full p-3 border rounded-md bg-background" />
                            </div>
                        </div>

                        <Button type="submit" className="w-full py-6 text-lg">
                            Place Demo Order
                        </Button>
                    </form>
                </div>

                {/* Summary */}
                <div className="bg-muted/30 p-6 rounded-lg h-fit">
                    <h3 className="font-serif text-xl mb-6">Order Summary</h3>
                    <div className="space-y-4 mb-6">
                        {items.map(item => (
                            <div key={item.product.id} className="flex justify-between text-sm">
                                <span>{language === 'en' ? item.product.name_en : item.product.name_pl} x {item.quantity}</span>
                                <span>{language === 'en' ? `€${item.product.price_eur * item.quantity}` : `${item.product.price_pln * item.quantity} PLN`}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t pt-4 flex justify-between font-medium text-lg">
                        <span>Total</span>
                        <span>{subtotal}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
