'use client';

import { use } from 'react';
import Header from '@/components/models/Header';
import Image from 'next/image';
import Link from 'next/link';
import { modelsData } from '@/app/models/data';
import { tissusData } from '@/app/models/tissus-data';
import TissuCard from '@/components/models/TissuCard';

interface TissusClientProps {
    id: string;
}

export default function TissusClient({ id }: TissusClientProps) {
    const modelId = parseInt(id);
    const model = modelsData.find(m => m.id === modelId);

    if (!model) {
        return <div>Modèle non trouvé</div>;
    }

    return (
        <div className="min-h-screen relative">
            {/* Header fixe */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <Header />
            </div>

            {/* Main content */}
            <main className="min-h-screen pt-20">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 p-4">
                    {/* Colonne modèle (1 colonne) */}
                    <div className="col-span-1 lg:col-span-1">
                        <div className="lg:sticky lg:top-20 p-4 border border-gray-300 rounded-3xl">
                            <div className="relative w-full rounded-2xl overflow-hidden">
                                <Image
                                    src={model.image}
                                    alt={model.titre}
                                    width={model.width}
                                    height={model.height}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                            <div className="mt-4">
                                <h1 className="text-3xl font-bold mb-2">{model.titre}</h1>
                                <p className="text-gray-600">{model.description}</p>
                            </div>
                        </div>
                    </div>

                    {/* Colonnes tissus (Responsive) */}
                    <div className="col-span-1 lg:col-span-4">
                        <h2 className="text-2xl font-bold mb-4">Choisissez votre tissu</h2>

                        {/* Vue XL (4 colonnes) */}
                        <div className="hidden xl:flex gap-4 items-start">
                            {Array.from({ length: 4 }).map((_, colIndex) => (
                                <div key={colIndex} className="flex-1 flex flex-col gap-4">
                                    {tissusData
                                        .filter((_, index) => index % 4 === colIndex)
                                        .map((tissu) => (
                                            <TissuCard key={tissu.id} tissu={tissu} modelId={id} />
                                        ))}
                                </div>
                            ))}
                        </div>

                        {/* Vue LG (3 colonnes) */}
                        <div className="hidden lg:flex xl:hidden gap-4 items-start">
                            {Array.from({ length: 3 }).map((_, colIndex) => (
                                <div key={colIndex} className="flex-1 flex flex-col gap-4">
                                    {tissusData
                                        .filter((_, index) => index % 3 === colIndex)
                                        .map((tissu) => (
                                            <TissuCard key={tissu.id} tissu={tissu} modelId={id} />
                                        ))}
                                </div>
                            ))}
                        </div>

                        {/* Vue MD (2 colonnes) */}
                        <div className="hidden md:flex lg:hidden gap-4 items-start">
                            {Array.from({ length: 2 }).map((_, colIndex) => (
                                <div key={colIndex} className="flex-1 flex flex-col gap-4">
                                    {tissusData
                                        .filter((_, index) => index % 2 === colIndex)
                                        .map((tissu) => (
                                            <TissuCard key={tissu.id} tissu={tissu} modelId={id} />
                                        ))}
                                </div>
                            ))}
                        </div>

                        {/* Vue Mobile/SM (1 colonne) */}
                        <div className="flex md:hidden gap-4 items-start">
                            <div className="flex-1 flex flex-col gap-4">
                                {tissusData.map((tissu) => (
                                    <TissuCard key={tissu.id} tissu={tissu} modelId={id} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
