import React, { useState } from 'react';

export default function Simulator() {
    const [hours, setHours] = useState(5);
    const [rate, setRate] = useState(40);

    const yearlyGain = (hours * 52 * rate).toLocaleString('fr-FR');
    const yearlyHours = hours * 52;

    return (
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-3xl font-bold mb-6 text-neonCoral">Estimez votre potentiel</h2>
                <p className="text-textMuted mb-8">Combien d'heures (et d'argent) perdez-vous chaque semaine ?</p>
                <div className="glass-dark p-8 rounded-2xl space-y-8">
                    <div>
                        <div className="flex justify-between font-bold mb-4 text-sm uppercase tracking-wide">
                            <span>Heures perdues / semaine</span>
                            <span className="text-neonCoral font-mono">{hours}h</span>
                        </div>
                        <input
                            type="range" min="1" max="20" value={hours}
                            onChange={(e) => setHours(e.target.value)}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neonCoral"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between font-bold mb-4 text-sm uppercase tracking-wide">
                            <span>Taux Horaire Moyen (€)</span>
                            <span className="text-neonCoral font-mono">{rate}€</span>
                        </div>
                        <input
                            type="range" min="20" max="150" value={rate}
                            onChange={(e) => setRate(e.target.value)}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-neonCoral"
                        />
                    </div>
                </div>
            </div>
            <div className="text-center relative">
                <div className="absolute inset-0 bg-neonCoral/10 blur-[100px] rounded-full"></div>
                <div className="relative z-10 border border-white/10 bg-white/5 p-12 rounded-full aspect-square flex flex-col items-center justify-center backdrop-blur-md">
                    <h3 className="text-textMuted uppercase tracking-widest text-xs mb-2">Gain annuel potentiel</h3>
                    <div className="text-5xl md:text-7xl font-mono font-bold text-white mb-2">{yearlyGain}€</div>
                    <p className="text-xl text-gray-300">et <span className="text-neonCoral font-bold">{yearlyHours}h</span> de liberté.</p>
                </div>
            </div>
        </div>
    );
}