'use client';

import { useState } from 'react';
import Header from '@/components/models/Header';
import Image from 'next/image';
import { modelsData } from '@/app/models/data';
import { tissusData } from '@/app/models/tissus-data';
import Calendar from '@/components/ui/Calendar';
import RulerIcon from '@/components/icons/RulerIcon';
import CalendarIcon from '@/components/icons/CalendarIcon';
import ArrowLeftIcon from '@/components/icons/ArrowLeftIcon';

interface MesureClientProps {
    id: string;
    tissuId: string;
}

export default function MesureClient({ id, tissuId }: MesureClientProps) {
    const modelId = parseInt(id);
    const fabricId = parseInt(tissuId);

    const model = modelsData.find(m => m.id === modelId);
    const tissu = tissusData.find(t => t.id === fabricId);

    const [mode, setMode] = useState<'mesure' | 'rendez-vous' | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>();
    const [showConfirmation, setShowConfirmation] = useState(false);

    // États pour le formulaire de mesures
    const [mesures, setMesures] = useState({
        taille: '',
        tourPoitrine: '',
        tourHanches: '',
        tourTaille: '',
        largeurEpaules: '',
        longueurBras: ''
    });

    if (!model || !tissu) {
        return <div>Modèle ou tissu non trouvé</div>;
    }

    const handleMesureSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowConfirmation(true);
        setTimeout(() => setShowConfirmation(false), 3000);
    };

    const handleRendezVousSubmit = () => {
        if (selectedDate) {
            setShowConfirmation(true);
            setTimeout(() => setShowConfirmation(false), 3000);
        }
    };

    return (
        <div className="min-h-screen relative">
            {/* Header fixe */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <Header />
            </div>

            {/* Main content */}
            <main className="min-h-screen pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4 lg:p-8">
                    {/* Colonne 1 : Modèle */}
                    <div className="p-6 h-fit border border-gray-300 rounded-3xl">
                        <h2 className="text-2xl font-bold mb-4">Votre modèle</h2>
                        <div className="relative w-full rounded-2xl overflow-hidden mb-4" style={{ maxHeight: '400px' }}>
                            {/* Skeleton loader */}
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer rounded-2xl"
                                style={{
                                    aspectRatio: `${model.width} / ${model.height}`,
                                    backgroundSize: '200% 100%',
                                    maxHeight: '400px'
                                }}
                            />

                            <Image
                                src={model.image}
                                alt={model.titre}
                                width={model.width}
                                height={model.height}
                                className="w-full h-auto object-cover relative"
                                style={{ maxHeight: '400px' }}
                                loading="lazy"
                            />
                        </div>
                        <h3 className="text-xl font-bold">{model.titre}</h3>
                        <p className="text-gray-600">{model.description}</p>
                    </div>

                    {/* Colonne 2 : Tissu */}
                    <div className="p-6 h-fit border border-gray-300 rounded-3xl">
                        <h2 className="text-2xl font-bold mb-4">Votre tissu</h2>
                        <div className="relative w-full rounded-2xl overflow-hidden mb-4" style={{ maxHeight: '400px' }}>
                            {/* Skeleton loader */}
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer rounded-2xl"
                                style={{
                                    aspectRatio: `${tissu.width} / ${tissu.height}`,
                                    backgroundSize: '200% 100%',
                                    maxHeight: '400px'
                                }}
                            />

                            <Image
                                src={tissu.image}
                                alt={tissu.titre}
                                width={tissu.width}
                                height={tissu.height}
                                className="w-full h-auto object-cover relative"
                                style={{ maxHeight: '400px' }}
                                loading="lazy"
                            />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{tissu.titre}</h3>
                        <div className="space-y-1 text-sm">
                            <p><span className="font-semibold">Qualité:</span> {tissu.qualite}</p>
                            <p><span className="font-semibold">Couleur:</span> {tissu.couleur}</p>
                            <p className="text-lg font-bold text-gray-900 mt-2">{tissu.prix.toFixed(2)} €</p>
                        </div>
                    </div>

                    {/* Colonne 3 : Finaliser la commande */}
                    <div className="p-6 h-fit border border-gray-300 rounded-3xl">
                        <h2 className="text-2xl font-bold mb-6">Finaliser votre commande</h2>

                        {/* Choix initial : Mesure ou Rendez-vous */}
                        {!mode && (
                            <div className="space-x-4 flex">
                                <button
                                    onClick={() => setMode('mesure')}
                                    className="w-full flex flex-col py-10 px-6 bg-gray-900 text-white rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 cursor-pointer"
                                >
                                    <RulerIcon size={28} />
                                    Prendre mes mesures
                                </button>
                                <button
                                    onClick={() => setMode('rendez-vous')}
                                    className="w-full flex flex-col py-10 px-6 bg-gray-900 text-white rounded-2xl font-semibold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3 cursor-pointer"
                                >
                                    <CalendarIcon size={28} />
                                    Prendre rendez-vous
                                </button>
                            </div>
                        )}

                        {/* Bouton retour */}
                        {mode && (
                            <button
                                onClick={() => setMode(null)}
                                className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
                            >
                                <ArrowLeftIcon size={20} />
                                Retour aux choix
                            </button>
                        )}

                        {/* Formulaire de mesures */}
                        {mode === 'mesure' && (
                            <form onSubmit={handleMesureSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Taille (cm)</label>
                                    <input
                                        type="number"
                                        value={mesures.taille}
                                        onChange={(e) => setMesures({ ...mesures, taille: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                                        required
                                        min="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Tour de poitrine (cm)</label>
                                    <input
                                        type="number"
                                        value={mesures.tourPoitrine}
                                        onChange={(e) => setMesures({ ...mesures, tourPoitrine: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                                        required
                                        min="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Tour de hanches (cm)</label>
                                    <input
                                        type="number"
                                        value={mesures.tourHanches}
                                        onChange={(e) => setMesures({ ...mesures, tourHanches: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                                        required
                                        min="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Tour de taille (cm)</label>
                                    <input
                                        type="number"
                                        value={mesures.tourTaille}
                                        onChange={(e) => setMesures({ ...mesures, tourTaille: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                                        required
                                        min="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Largeur d'épaules (cm)</label>
                                    <input
                                        type="number"
                                        value={mesures.largeurEpaules}
                                        onChange={(e) => setMesures({ ...mesures, largeurEpaules: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                                        required
                                        min="0"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-2">Longueur de bras (cm)</label>
                                    <input
                                        type="number"
                                        value={mesures.longueurBras}
                                        onChange={(e) => setMesures({ ...mesures, longueurBras: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                                        required
                                        min="0"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gray-900 text-white py-3 px-6 rounded-full font-semibold hover:bg-gray-800 transition-all"
                                >
                                    Valider les mesures
                                </button>
                            </form>
                        )}

                        {/* Calendrier de rendez-vous */}
                        {mode === 'rendez-vous' && (
                            <div className="space-y-4">
                                <div className="flex justify-center">
                                    <Calendar
                                        selected={selectedDate}
                                        onSelect={setSelectedDate}
                                    />
                                </div>
                                {selectedDate && (
                                    <div className="text-center text-sm text-gray-600 mb-4">
                                        Date sélectionnée : {selectedDate.toLocaleDateString('fr-FR', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </div>
                                )}
                                <button
                                    onClick={handleRendezVousSubmit}
                                    disabled={!selectedDate}
                                    className={`w-full py-3 px-6 rounded-full font-semibold transition-all ${selectedDate
                                        ? 'bg-gray-900 text-white hover:bg-gray-800'
                                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    Confirmer le rendez-vous
                                </button>
                            </div>
                        )}

                        {/* Message de confirmation */}
                        {showConfirmation && (
                            <div className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg animate-fade-in">
                                <p className="font-semibold">✓ Confirmation enregistrée !</p>
                                <p className="text-sm">Nous vous contacterons bientôt.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
