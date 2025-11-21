import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun, ShoppingBag, Heart, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const Header = () => {
    const { t, language, setLanguage } = useLanguage();
    const { theme, setTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'pl' : 'en');
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
            <div className="container flex h-16 items-center justify-between">
                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="font-serif text-2xl font-bold tracking-wider">
                        House of Venus
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
                    <Link to="/shop" className="hover:text-venus transition-colors">
                        {t('nav.shop')}
                    </Link>
                    <Link to="/collections" className="hover:text-venus transition-colors">
                        {t('nav.collections')}
                    </Link>
                    <Link to="/venus-calculator" className="hover:text-venus transition-colors">
                        {t('nav.venus_calculator')}
                    </Link>
                    <Link to="/lookbook" className="hover:text-venus transition-colors">
                        {t('nav.lookbook')}
                    </Link>
                    <Link to="/blog" className="hover:text-venus transition-colors">
                        {t('nav.blog')}
                    </Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleLanguage}
                        className="font-bold text-xs w-8 h-8"
                    >
                        {language.toUpperCase()}
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="w-8 h-8"
                    >
                        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        <span className="sr-only">Toggle theme</span>
                    </Button>

                    <Link to="/wishlist">
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                            <Heart className="h-4 w-4" />
                        </Button>
                    </Link>

                    <Link to="/account">
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                            <User className="h-4 w-4" />
                        </Button>
                    </Link>

                    <Link to="/cart">
                        <Button variant="ghost" size="icon" className="w-8 h-8 relative">
                            <ShoppingBag className="h-4 w-4" />
                            {/* Cart count badge would go here */}
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Mobile Menu (Basic) */}
            {isMenuOpen && (
                <div className="lg:hidden border-t p-4 bg-background">
                    <nav className="flex flex-col gap-4">
                        <Link to="/shop" onClick={() => setIsMenuOpen(false)}>{t('nav.shop')}</Link>
                        <Link to="/collections" onClick={() => setIsMenuOpen(false)}>{t('nav.collections')}</Link>
                        <Link to="/venus-calculator" onClick={() => setIsMenuOpen(false)}>{t('nav.venus_calculator')}</Link>
                        <Link to="/lookbook" onClick={() => setIsMenuOpen(false)}>{t('nav.lookbook')}</Link>
                        <Link to="/blog" onClick={() => setIsMenuOpen(false)}>{t('nav.blog')}</Link>
                    </nav>
                </div>
            )}
        </header>
    );
};
