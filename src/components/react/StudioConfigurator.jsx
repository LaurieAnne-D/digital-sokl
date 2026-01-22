import React, { useState, useEffect } from 'react';

export default function StudioConfigurator() {
    const [config, setConfig] = useState({ style: 'modern', color: 'blue', animBtn: 'scale', name: '' });
    const [animating, setAnimating] = useState(false);

    // Map des couleurs Tailwind
    const colorsMap = {
        blue: { bg: 'bg-blue-600', text: 'text-blue-500', badge: 'bg-blue-100 text-blue-800' },
        green: { bg: 'bg-emerald-500', text: 'text-emerald-500', badge: 'bg-emerald-100 text-emerald-800' },
        orange: { bg: 'bg-orange-500', text: 'text-orange-500', badge: 'bg-orange-100 text-orange-800' },
        purple: { bg: 'bg-purple-600', text: 'text-purple-500', badge: 'bg-purple-100 text-purple-800' }
    };

    const theme = colorsMap[config.color];

    // Animation simulée
    useEffect(() => {
        setAnimating(true);
        const timer = setTimeout(() => setAnimating(false), 500);
        return () => clearTimeout(timer);
    }, [config]);

    return (
        <div className="grid lg:grid-cols-12 gap-8 h-full">
            {/* Formulaire */}
            <div className="lg:col-span-5 glass-dark p-6 rounded-2xl h-[600px] overflow-y-auto">
                <div className="space-y-8">
                    <div>
                        <label className="block text-sm font-bold text-neonCoral mb-2 uppercase font-mono">1. Nom de l'activité</label>
                        <input
                            type="text"
                            placeholder="Ex: Le Jardin Créole"
                            className="w-full bg-black/30 border border-white/10 rounded p-3 text-white focus:border-neonCoral outline-none"
                            onChange={(e) => setConfig({ ...config, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-neonCoral mb-2 uppercase font-mono">2. Style</label>
                        <div className="grid grid-cols-3 gap-3">
                            {['modern', 'elegant', 'bold'].map(style => (
                                <button
                                    key={style}
                                    onClick={() => setConfig({ ...config, style })}
                                    className={`p-3 rounded border transition-all ${config.style === style ? 'border-neonCoral bg-neonCoral/10 text-neonCoral' : 'border-white/10 bg-white/5'}`}
                                >
                                    <span className="capitalize">{style}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-neonCoral mb-2 uppercase font-mono">3. Couleur</label>
                        <div className="flex gap-3">
                            {Object.keys(colorsMap).map(color => (
                                <button
                                    key={color}
                                    onClick={() => setConfig({ ...config, color })}
                                    className={`w-8 h-8 rounded-full border-2 ${config.color === color ? 'border-white scale-110' : 'border-transparent'}`}
                                    style={{ backgroundColor: color === 'blue' ? '#2563EB' : color === 'green' ? '#10B981' : color === 'orange' ? '#F97316' : '#9333EA' }}
                                ></button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Preview Phone */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center bg-[#1e1e1e] rounded-2xl p-4 border border-white/5">
                <div className="w-[300px] h-[550px] bg-black rounded-[40px] border-[8px] border-gray-800 shadow-2xl overflow-hidden relative flex flex-col">
                    {/* Header */}
                    <div className={`h-36 p-6 flex flex-col justify-end text-white transition-colors duration-500 ${theme.bg}`}>
                        <div className={config.style === 'modern' ? 'font-sans font-bold text-2xl' : config.style === 'elegant' ? 'font-serif italic text-3xl' : 'font-mono uppercase font-black text-2xl'}>
                            {config.name || "Votre Activité"}
                        </div>
                        <div className="text-[10px] opacity-80 uppercase tracking-widest">Slogan ici</div>
                    </div>
                    {/* Body */}
                    <div className="p-6 space-y-6 flex-grow bg-[#0f172a] text-white">
                        <div className={`space-y-2 transition-all duration-700 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                            <div className="h-4 bg-white/10 rounded w-1/3"></div>
                            <div className="h-2 bg-white/5 rounded w-full"></div>
                            <div className="h-2 bg-white/5 rounded w-5/6"></div>
                        </div>
                        <button className={`w-full py-3 text-white rounded-lg font-bold shadow-lg transform transition-all ${config.animBtn === 'scale' ? 'hover:scale-105' : 'hover:animate-bounce'} ${theme.bg}`}>
                            Réserver
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}