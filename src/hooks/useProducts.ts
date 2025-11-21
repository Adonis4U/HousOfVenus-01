import { useState, useEffect } from 'react';
import { Product } from '@/types/domain';

const MOCK_PRODUCTS: Product[] = [
    {
        id: '1',
        name_en: 'Celestial Silk Dress',
        name_pl: 'Jedwabna Sukienka Celestial',
        slug: 'celestial-silk-dress',
        description_en: 'A flowing silk dress inspired by the night sky.',
        description_pl: 'Zwiewna jedwabna sukienka inspirowana nocnym niebem.',
        price_pln: 1200,
        price_eur: 280,
        images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop'],
        category: 'dress',
        venus_signs: ['pisces', 'cancer', 'libra'],
        sizes: ['XS', 'S', 'M', 'L'],
        in_stock: true,
        is_featured: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '2',
        name_en: 'Golden Hour Top',
        name_pl: 'Top Golden Hour',
        slug: 'golden-hour-top',
        description_en: 'Shimmering gold top perfect for Leo placements.',
        description_pl: 'Mieniący się złoty top idealny dla Lwa.',
        price_pln: 450,
        price_eur: 105,
        images: ['https://images.unsplash.com/photo-1551163943-3f6a29e39426?q=80&w=1000&auto=format&fit=crop'],
        category: 'top',
        venus_signs: ['leo', 'aries', 'sagittarius'],
        sizes: ['S', 'M', 'L'],
        in_stock: true,
        is_featured: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '3',
        name_en: 'Velvet Midnight Blazer',
        name_pl: 'Aksamitna Marynarka Midnight',
        slug: 'velvet-midnight-blazer',
        description_en: 'Structured velvet blazer for the ambitious Capricorn.',
        description_pl: 'Strukturalna aksamitna marynarka dla ambitnego Koziorożca.',
        price_pln: 890,
        price_eur: 210,
        images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop'],
        category: 'top',
        venus_signs: ['capricorn', 'scorpio', 'virgo'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        in_stock: true,
        is_featured: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    },
    {
        id: '4',
        name_en: 'Ethereal Tulle Skirt',
        name_pl: 'Eteryczna Tiulowa Spódnica',
        slug: 'ethereal-tulle-skirt',
        description_en: 'Soft layers of tulle for a romantic look.',
        description_pl: 'Miękkie warstwy tiulu dla romantycznego wyglądu.',
        price_pln: 550,
        price_eur: 130,
        images: ['https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1000&auto=format&fit=crop'],
        category: 'bottom',
        venus_signs: ['libra', 'taurus', 'pisces'],
        sizes: ['S', 'M', 'L'],
        in_stock: true,
        is_featured: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    }
];

export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            setProducts(MOCK_PRODUCTS);
            setLoading(false);
        }, 500);
    }, []);

    return { products, loading };
};
