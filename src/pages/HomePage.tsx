import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';

const HomePage = () => {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop"
                        alt="House of Venus Hero"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                {/* Content */}
                <div className="relative z-10 text-center text-white max-w-3xl px-4">
                    <h1 className="text-5xl md:text-7xl font-serif mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                        House of Venus
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 font-light tracking-wide animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                        Fashion aligned with your cosmic energy.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
                        <Link to="/venus-calculator">
                            <Button size="lg" className="w-full sm:w-auto bg-venus hover:bg-venus/90 text-white border-none">
                                <Star className="mr-2 h-4 w-4" /> Calculate Your Sign
                            </Button>
                        </Link>
                        <Link to="/shop">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white hover:text-black">
                                Shop Collection
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Zodiac Slider / Categories Teaser */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif mb-4">Shop by Element</h2>
                        <p className="text-muted-foreground">Discover styles that resonate with your elemental nature.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: 'Fire', signs: 'Aries, Leo, Sagittarius', img: 'https://images.unsplash.com/photo-1517503733527-68124955dbd3?q=80&w=1000&auto=format&fit=crop' },
                            { name: 'Earth', signs: 'Taurus, Virgo, Capricorn', img: 'https://images.unsplash.com/photo-1500336624523-d727130c3328?q=80&w=1000&auto=format&fit=crop' },
                            { name: 'Air', signs: 'Gemini, Libra, Aquarius', img: 'https://images.unsplash.com/photo-1506477331477-33d5d8b3dc85?q=80&w=1000&auto=format&fit=crop' },
                            { name: 'Water', signs: 'Cancer, Scorpio, Pisces', img: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1000&auto=format&fit=crop' }
                        ].map((element) => (
                            <Link key={element.name} to="/shop" className="group relative aspect-[3/4] overflow-hidden rounded-lg">
                                <img
                                    src={element.img}
                                    alt={element.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <h3 className="text-2xl font-serif mb-1">{element.name}</h3>
                                    <p className="text-sm opacity-80">{element.signs}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lookbook Teaser */}
            <section className="py-20 bg-muted/30">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <img
                                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop"
                                alt="Lookbook"
                                className="rounded-lg shadow-xl"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="text-4xl font-serif mb-6">The Cosmic Collection</h2>
                            <p className="text-lg text-muted-foreground mb-8">
                                Explore our latest editorial featuring styles curated for the current planetary transits.
                                Embrace the energy of the season with fabrics and cuts that align with the stars.
                            </p>
                            <Link to="/lookbook">
                                <Button size="lg" variant="default">
                                    View Lookbook <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
