export type VenusSign =
    | 'aries' | 'taurus' | 'gemini' | 'cancer'
    | 'leo' | 'virgo' | 'libra' | 'scorpio'
    | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export interface VenusSignResult {
    sign: VenusSign;
    element: 'fire' | 'earth' | 'air' | 'water';
    quality: 'cardinal' | 'fixed' | 'mutable';
    keywords: string[];
}

const SIGNS: VenusSign[] = [
    'aries', 'taurus', 'gemini', 'cancer',
    'leo', 'virgo', 'libra', 'scorpio',
    'sagittarius', 'capricorn', 'aquarius', 'pisces'
];

export const getVenusSignInfo = (sign: VenusSign): VenusSignResult => {
    // This would be a database lookup or more complex object in reality
    const info: Record<VenusSign, Omit<VenusSignResult, 'sign'>> = {
        aries: { element: 'fire', quality: 'cardinal', keywords: ['Bold', 'Passionate', 'Direct'] },
        taurus: { element: 'earth', quality: 'fixed', keywords: ['Sensual', 'Loyal', 'Luxury-loving'] },
        gemini: { element: 'air', quality: 'mutable', keywords: ['Playful', 'Curious', 'Flirty'] },
        cancer: { element: 'water', quality: 'cardinal', keywords: ['Nurturing', 'Sentimental', 'Protective'] },
        leo: { element: 'fire', quality: 'fixed', keywords: ['Dramatic', 'Warm', 'Generous'] },
        virgo: { element: 'earth', quality: 'mutable', keywords: ['Practical', 'Devoted', 'Detail-oriented'] },
        libra: { element: 'air', quality: 'cardinal', keywords: ['Harmonious', 'Romantic', 'Aesthetic'] },
        scorpio: { element: 'water', quality: 'fixed', keywords: ['Intense', 'Magnetic', 'Deep'] },
        sagittarius: { element: 'fire', quality: 'mutable', keywords: ['Adventurous', 'Free-spirited', 'Honest'] },
        capricorn: { element: 'earth', quality: 'cardinal', keywords: ['Ambitious', 'Disciplined', 'Classy'] },
        aquarius: { element: 'air', quality: 'fixed', keywords: ['Unique', 'Unconventional', 'Friendly'] },
        pisces: { element: 'water', quality: 'mutable', keywords: ['Dreamy', 'Compassionate', 'Artistic'] },
    };

    return { sign, ...info[sign] };
};

export const calculateVenusSign = (date: Date): VenusSignResult => {
    // STUB: Simple logic based on month for demo purposes
    // In reality, Venus sign differs from Sun sign and needs ephemeris
    // For this stub, we'll just return a sign based on the month index

    const month = date.getMonth(); // 0-11
    const signIndex = month % 12;

    return getVenusSignInfo(SIGNS[signIndex]);
};
