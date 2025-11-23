'use client';

import { useState } from 'react';
import Link from 'next/link';
import SearchIcon from '@/components/icons/SearchIcon';
import ShoppingCartIcon from '@/components/icons/ShoppingCartIcon';

export default function Header() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Recherche:', searchQuery);
        // Ici tu peux ajouter la logique de recherche
        setIsSearchOpen(false);
        setSearchQuery('');
    };

    return (
        <header className="w-full py-4 px-6 bg-background">
            <div className="flex items-center justify-between gap-4">
                {/* Logo à gauche */}
                <div>
                    <Link href="/">
                        <h1 className="text-3xl font-bold text-gray-900 cursor-pointer hover:opacity-80 transition-opacity">
                            DressArt
                        </h1>
                    </Link>
                </div>

                {/* Zone de recherche et panier à droite */}
                <div className="flex items-center gap-4">
                    {/* Zone de recherche */}
                    <div className="rounded-full overflow-hidden transition-all duration-300 ease-in-out"
                        style={{
                            width: isSearchOpen ? '300px' : '40px',
                            maxWidth: '100%'
                        }}>
                        {!isSearchOpen ? (
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors w-full h-full cursor-pointer"
                                aria-label="Rechercher"
                            >
                                <SearchIcon className="w-6 h-6 text-gray-700" />
                            </button>
                        ) : (
                            <form onSubmit={handleSearchSubmit} className="flex items-center px-4 py-2 bg-gray-100 rounded-full">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Rechercher..."
                                    className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-600"
                                    autoFocus
                                    onBlur={() => {
                                        if (!searchQuery) {
                                            setIsSearchOpen(false);
                                        }
                                    }}
                                />
                                <button
                                    type="submit"
                                    className="ml-2 cursor-pointer"
                                    aria-label="Envoyer la recherche"
                                >
                                    <SearchIcon className="w-5 h-5 text-gray-700" />
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Icône panier */}
                    <button
                        className="p-2 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
                        aria-label="Panier"
                    >
                        <ShoppingCartIcon className="w-6 h-6 text-gray-700" />
                    </button>
                </div>
            </div>
        </header>
    );
}
