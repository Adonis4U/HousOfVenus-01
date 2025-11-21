import React from 'react';

const BlogPage = () => {
    return (
        <div className="container py-10">
            <h1 className="text-4xl font-serif mb-8 text-center">Cosmic Journal</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="group cursor-pointer">
                        <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-4">
                            <img
                                src={`https://images.unsplash.com/photo-${item === 1 ? '1518531933037-9a6960f270d6' : item === 2 ? '1532968961962-80429cbc3f4d' : '1516575334481-f85287c2c81d'}?q=80&w=1000&auto=format&fit=crop`}
                                alt="Blog post"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="space-y-2">
                            <span className="text-xs font-medium text-venus uppercase tracking-wider">Astrology</span>
                            <h3 className="text-xl font-serif group-hover:underline">
                                {item === 1 ? 'Venus Retrograde: What it Means for Your Wardrobe' : item === 2 ? 'Dressing for Your Rising Sign' : 'The Colors of Love: Venus through the Signs'}
                            </h3>
                            <p className="text-muted-foreground line-clamp-2">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlogPage;
