import React from 'react';

const LookbookPage = () => {
    return (
        <div className="container py-10">
            <h1 className="text-4xl font-serif mb-8 text-center">Seasonal Lookbook</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="aspect-[3/4] bg-muted rounded-lg overflow-hidden relative group">
                        <img
                            src={`https://images.unsplash.com/photo-${item === 1 ? '1496747611176-843222e1e57c' : item === 2 ? '1509631179647-b8b041b46ebe' : item === 3 ? '1515886657613-9f3515b0c78f' : '1529139574466-a302d2753cd5'}?q=80&w=1000&auto=format&fit=crop`}
                            alt={`Look ${item}`}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <h3 className="text-xl font-serif">Look {item}</h3>
                            <p className="text-sm">Venus in Libra Collection</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LookbookPage;
