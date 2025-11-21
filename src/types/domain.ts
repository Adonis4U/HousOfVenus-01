import { VenusSign } from '@/lib/venusMath';

export interface Product {
    id: string;
    name_en: string;
    name_pl: string;
    slug: string;
    description_en: string;
    description_pl: string;
    price_pln: number;
    price_eur: number;
    images: string[];
    category: 'dress' | 'top' | 'bottom' | 'accessory' | 'jewelry';
    venus_signs: VenusSign[];
    sun_signs?: VenusSign[];
    rising_signs?: VenusSign[];
    sizes: string[];
    in_stock: boolean;
    is_featured: boolean;
    created_at: string;
    updated_at: string;
}

export interface Collection {
    id: string;
    slug: string;
    name_en: string;
    name_pl: string;
    description_en: string;
    description_pl: string;
    featured_signs: VenusSign[];
    hero_image: string;
    gradient_from: string;
    gradient_to: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
    size: string;
}

export interface WishlistItem {
    product: Product;
    added_at: string;
}
