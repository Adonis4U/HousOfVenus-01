import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useVenusProfile } from '@/contexts/VenusProfileContext';
import { calculateVenusSign } from '@/lib/venusMath';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const VenusCalculatorPage = () => {
    const { t } = useLanguage();
    const { profile, setProfile } = useVenusProfile();
    const [date, setDate] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!date) return;

        setLoading(true);
        // Simulate calculation delay
        setTimeout(() => {
            const birthDate = new Date(date);
            const result = calculateVenusSign(birthDate);

            setProfile({
                sign: result.sign,
                result: result,
                calculatedAt: new Date()
            });
            setLoading(false);
        }, 800);
    };

    return (
        <div className="container py-10 max-w-2xl">
            <h1 className="text-3xl font-serif mb-6 text-center">{t('venus.title')}</h1>

            {!profile ? (
                <div className="bg-card border p-8 rounded-lg shadow-sm">
                    <p className="mb-6 text-muted-foreground text-center">{t('venus.subtitle')}</p>
                    <form onSubmit={handleCalculate} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">{t('venus.input_date')}</label>
                            <input
                                type="date"
                                required
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full p-3 border rounded-md bg-background focus:ring-2 focus:ring-venus outline-none transition-all"
                            />
                        </div>
                        <Button type="submit" className="w-full py-6 text-lg" disabled={loading}>
                            {loading ? t('common.loading') : t('venus.calculate_btn')}
                        </Button>
                    </form>
                </div>
            ) : (
                <div className="bg-card border p-8 rounded-lg shadow-sm text-center animate-in fade-in zoom-in duration-500">
                    <div className="mb-6">
                        <h2 className="text-2xl font-serif mb-2">Your Venus is in <span className="text-venus capitalize">{profile.sign}</span></h2>
                        <div className="text-4xl mb-4">
                            {/* Placeholder for Zodiac Icon */}
                            ✨
                        </div>
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                            {profile.result.keywords.map(k => (
                                <span key={k} className="px-3 py-1 bg-secondary rounded-full text-sm font-medium">
                                    {k}
                                </span>
                            ))}
                        </div>
                        <p className="text-muted-foreground mb-8">
                            This placement suggests a {profile.result.element} style in love and aesthetics.
                            You are drawn to {profile.result.quality} energy.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Link to={`/collections/${profile.sign}`}>
                                <Button className="w-full" variant="default">
                                    Shop {profile.sign} Collection
                                </Button>
                            </Link>
                            <Button variant="outline" onClick={() => setProfile(null)}>
                                {t('venus.recalculate')}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VenusCalculatorPage;
