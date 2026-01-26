import React, { useState, useEffect } from 'react';

export default function StudioConfigurator() {
    const [step, setStep] = useState(1);
    const [config, setConfig] = useState({
        name: '',
        themeColor: '#E05D3A',
        font: 'sans',
        radius: 'square',
        mode: 'light',
        animScroll: 'fade',
        animBtn: 'scale'
    });

    // Options logic (using Set for easy add/remove)
    const [selectedOptions, setSelectedOptions] = useState(new Set(['services', 'whatsapp', 'map']));

    const [price, setPrice] = useState(800);

    const toggleOption = (value, priceToAdd = 0) => {
        const newOptions = new Set(selectedOptions);
        if (newOptions.has(value)) {
            newOptions.delete(value);
        } else {
            newOptions.add(value);
        }
        setSelectedOptions(newOptions);
    };

    // Price Calculation
    useEffect(() => {
        let total = 800;
        if (selectedOptions.has('faq')) total += 50;
        if (selectedOptions.has('seo')) total += 150;
        if (selectedOptions.has('notion')) total += 300;
        setPrice(total);
    }, [selectedOptions]);

    // Helper for classes
    const isDark = config.mode === 'dark';
    const cardBg = isDark ? 'bg-[#222] border-[#333]' : 'bg-white border-gray-200';
    const textColor = isDark ? 'text-white' : 'text-ink';
    const subColor = isDark ? 'text-gray-400' : 'text-gray-500';
    const radiusClass = config.radius === 'rounded' ? 'rounded-lg' : (config.radius === 'pill' ? 'rounded-2xl' : 'rounded-none');
    const fabRadius = config.radius === 'pill' ? 'rounded-full' : (config.radius === 'rounded' ? 'rounded-xl' : 'rounded-none');

    // Font class map
    const fontClass = config.font === 'sans' ? 'font-sans' : (config.font === 'serif' ? 'font-serif italic' : 'font-mono uppercase tracking-widest');

    return (
        <div className="grid lg:grid-cols-12 min-h-screen">
            {/* LEFT COLUMN - CONFIGURATION */}
            <div className="lg:col-span-5 border-b-ink lg:border-b-0 lg:border-r-ink bg-paper flex flex-col h-full">

                <div className="p-8 pb-4">
                    <span className="text-acid bg-ink px-2 py-1 text-xs font-bold uppercase">Offre Express</span>
                    <h2 className="font-serif text-3xl mt-4">Le Studio.</h2>
                </div>

                {/* Tabs Nav */}
                <div className="flex border-y-ink bg-white">
                    <button
                        onClick={() => setStep(1)}
                        className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest border-r-ink transition-colors ${step === 1 ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-gray-50'}`}
                    >
                        01. Structure
                    </button>
                    <button
                        onClick={() => setStep(2)}
                        className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest border-r-ink transition-colors ${step === 2 ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-gray-50'}`}
                    >
                        02. Options
                    </button>
                    <button
                        onClick={() => setStep(3)}
                        className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest transition-colors ${step === 3 ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-gray-50'}`}
                    >
                        03. Design
                    </button>
                </div>

                {/* Form Content */}
                <div className="flex-grow p-8 overflow-y-auto pr-2 custom-scrollbar relative">
                    <form onSubmit={(e) => e.preventDefault()} className="pb-20 space-y-8">

                        {/* TAB 1: STRUCTURE */}
                        {step === 1 && (
                            <div className="space-y-8 animate-fadeIn">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Identité</label>
                                    <input
                                        type="text"
                                        placeholder="Nom de votre activité..."
                                        className="section-input w-full bg-transparent border-b border-ink font-mono text-sm py-2 outline-none focus:border-terracotta"
                                        value={config.name}
                                        onChange={(e) => setConfig({ ...config, name: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Contenu (Squelette)</label>
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center p-3 border border-ink bg-gray-200 opacity-50 cursor-not-allowed">
                                            <span className="text-xs font-mono">Héros (Intro)</span>
                                            <i className="fa-solid fa-check text-xs"></i>
                                        </div>

                                        {['services', 'gallery', 'reviews'].map(opt => (
                                            <label key={opt} className="cursor-pointer group block">
                                                <input
                                                    type="checkbox"
                                                    className="peer sr-only"
                                                    checked={selectedOptions.has(opt)}
                                                    onChange={() => toggleOption(opt)}
                                                />
                                                <div className="p-3 border border-ink bg-white peer-checked:bg-acid peer-checked:shadow-[4px_4px_0px_0px_#1A1A1A] transition-all flex justify-between items-center group-hover:translate-x-1">
                                                    <span className="text-xs font-mono capitalize">
                                                        {opt === 'services' ? 'Services / Tarifs' : (opt === 'gallery' ? 'Galerie Photos' : 'Avis Clients')}
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] text-gray-400 peer-checked:text-ink">Incl.</span>
                                                        <i className={`fa-solid fa-check text-ink transition-opacity ${selectedOptions.has(opt) ? 'opacity-100' : 'opacity-0'}`}></i>
                                                    </div>
                                                </div>
                                            </label>
                                        ))}

                                        <label className="cursor-pointer group block">
                                            <input
                                                type="checkbox"
                                                className="peer sr-only"
                                                checked={selectedOptions.has('faq')}
                                                onChange={() => toggleOption('faq')}
                                            />
                                            <div className="p-3 border border-ink bg-white peer-checked:bg-acid peer-checked:shadow-[4px_4px_0px_0px_#1A1A1A] transition-all flex justify-between items-center group-hover:translate-x-1">
                                                <span className="text-xs font-mono">FAQ</span>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[10px] font-bold ${selectedOptions.has('faq') ? 'text-ink' : 'text-terracotta'}`}>+50€</span>
                                                    <i className={`fa-solid fa-check text-ink transition-opacity ${selectedOptions.has('faq') ? 'opacity-100' : 'opacity-0'}`}></i>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                                <button type="button" onClick={() => setStep(2)} className="w-full py-3 mt-4 border border-ink font-bold text-xs uppercase hover:bg-ink hover:text-white transition-colors">Suivant →</button>
                            </div>
                        )}

                        {/* TAB 2: OPTIONS */}
                        {step === 2 && (
                            <div className="space-y-8 animate-fadeIn">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Conversion (FAB)</label>
                                    <div className="flex gap-2">
                                        {[
                                            { id: 'whatsapp', icon: 'fa-brands fa-whatsapp', color: 'text-green-500', label: 'WhatsApp' },
                                            { id: 'phone', icon: 'fa-solid fa-phone', color: '', label: 'Appel' },
                                            { id: 'calendar', icon: 'fa-regular fa-calendar', color: '', label: 'Réser.' }
                                        ].map(fab => (
                                            <label key={fab.id} className="flex-1 cursor-pointer block">
                                                <input type="checkbox" className="peer sr-only" checked={selectedOptions.has(fab.id)} onChange={() => toggleOption(fab.id)} />
                                                <div className="py-3 text-xs border border-gray-300 text-center hover:border-ink hover:bg-gray-100 peer-checked:bg-ink peer-checked:text-white peer-checked:border-ink transition-colors">
                                                    <i className={`${fab.icon} ${fab.color && !selectedOptions.has(fab.id) ? fab.color : ''} mr-1`}></i> {fab.label}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Boost Business</label>
                                    <div className="space-y-3">
                                        <label className="cursor-pointer group block">
                                            <input type="checkbox" className="peer sr-only" checked={selectedOptions.has('map')} onChange={() => toggleOption('map')} />
                                            <div className="p-3 border border-ink bg-white peer-checked:bg-acid peer-checked:shadow-[4px_4px_0px_0px_#1A1A1A] transition-all flex justify-between items-center group-hover:translate-x-1">
                                                <span className="text-xs font-mono">Intégration Google Maps</span>
                                                <i className={`fa-solid fa-check text-ink transition-opacity ${selectedOptions.has('map') ? 'opacity-100' : 'opacity-0'}`}></i>
                                            </div>
                                        </label>

                                        {[
                                            { id: 'seo', label: 'Pack SEO Local', price: 150 },
                                            { id: 'notion', label: 'Connecteur Notion', price: 300 },
                                        ].map(opt => (
                                            <label key={opt.id} className="cursor-pointer group block">
                                                <input type="checkbox" className="peer sr-only" checked={selectedOptions.has(opt.id)} onChange={() => toggleOption(opt.id)} />
                                                <div className="p-3 border border-ink bg-white peer-checked:bg-acid peer-checked:shadow-[4px_4px_0px_0px_#1A1A1A] transition-all flex justify-between items-center group-hover:translate-x-1">
                                                    <span className="text-xs font-mono">{opt.label}</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className={`text-[10px] font-bold ${selectedOptions.has(opt.id) ? 'text-ink' : 'text-terracotta'}`}>+{opt.price}€</span>
                                                        <i className={`fa-solid fa-check text-ink transition-opacity ${selectedOptions.has(opt.id) ? 'opacity-100' : 'opacity-0'}`}></i>
                                                    </div>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <button type="button" onClick={() => setStep(3)} className="w-full py-3 mt-4 border border-ink font-bold text-xs uppercase hover:bg-ink hover:text-white transition-colors">Suivant →</button>
                            </div>
                        )}

                        {/* TAB 3: DESIGN */}
                        {step === 3 && (
                            <div className="space-y-8 animate-fadeIn">
                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Couleur de marque</label>
                                    <div className="flex gap-4 border border-ink p-4 bg-white">
                                        {['#E05D3A', '#3B82F6', '#10B981', '#8B5CF6'].map(c => (
                                            <button
                                                key={c}
                                                type="button"
                                                className={`w-8 h-8 rounded-full border border-gray-300 hover:scale-110 transition-transform ${config.themeColor === c ? 'ring-2 ring-ink ring-offset-2' : ''}`}
                                                style={{ backgroundColor: c }}
                                                onClick={() => setConfig({ ...config, themeColor: c })}
                                            ></button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Typographie</label>
                                    <div className="grid grid-cols-3 gap-0 border border-ink bg-white">
                                        {[
                                            { id: 'sans', label: 'Moderne', font: 'font-sans' },
                                            { id: 'serif', label: 'Élégant', font: 'font-serif italic' },
                                            { id: 'mono', label: 'Impact', font: 'font-mono uppercase font-bold' }
                                        ].map(f => (
                                            <button
                                                key={f.id}
                                                type="button"
                                                className={`p-3 text-xs border-r border-ink last:border-r-0 hover:bg-acid ${f.font} ${config.font === f.id ? 'bg-ink text-white' : 'bg-white text-ink'}`}
                                                onClick={() => setConfig({ ...config, font: f.id })}
                                            >{f.label}</button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Ambiance</label>
                                    <div className="flex gap-4 items-center">
                                        <div className="flex gap-2">
                                            {[
                                                { id: 'square', label: '◼' },
                                                { id: 'rounded', label: '⬒', radius: 'rounded-lg' },
                                                { id: 'pill', label: '●', radius: 'rounded-full' }
                                            ].map(s => (
                                                <button
                                                    key={s.id}
                                                    type="button"
                                                    className={`w-10 h-10 border border-ink ${s.radius || ''} ${config.radius === s.id ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-gray-200'}`}
                                                    onClick={() => setConfig({ ...config, radius: s.id })}
                                                >{s.label}</button>
                                            ))}
                                        </div>
                                        <div className="flex border border-ink bg-white">
                                            <button type="button" onClick={() => setConfig({ ...config, mode: 'light' })} className={`px-3 py-2 text-xs border-r border-ink hover:bg-gray-100 ${config.mode === 'light' ? 'bg-ink text-white' : ''}`}>Clair</button>
                                            <button type="button" onClick={() => setConfig({ ...config, mode: 'dark' })} className={`px-3 py-2 text-xs ${config.mode === 'dark' ? 'bg-ink text-white' : ''}`}>Sombre</button>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-bold uppercase tracking-widest text-terracotta mb-3 block">Animations (Offertes)</label>
                                    <div className="grid grid-cols-1 gap-4 bg-white p-4 border border-ink">
                                        <div>
                                            <span className="text-[10px] uppercase block mb-2 font-bold">Scroll</span>
                                            <div className="flex flex-col gap-2">
                                                {['fade', 'slide'].map(anim => (
                                                    <label key={anim} className="cursor-pointer block">
                                                        <input
                                                            type="radio"
                                                            name="animScroll"
                                                            checked={config.animScroll === anim}
                                                            onChange={() => setConfig({ ...config, animScroll: anim })}
                                                            className="peer sr-only"
                                                        />
                                                        <div className={`text-xs p-2 border border-gray-300 peer-checked:bg-acid peer-checked:border-ink peer-checked:font-bold capitalize`}>
                                                            {anim === 'slide' ? 'Up' : 'Fondu'}
                                                        </div>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </form>
                </div>

                {/* Sticky Footer */}
                <div className="p-6 border-t-ink bg-paper sticky bottom-0 z-20 flex justify-between items-center">
                    <div>
                        <span className="text-[10px] uppercase text-gray-500">Budget Estimé</span>
                        <div className="text-4xl font-serif text-ink">{price}€</div>
                    </div>
                    <button className="bg-terracotta text-white px-6 py-3 font-bold hover:bg-ink transition-colors text-xs uppercase tracking-widest shadow-[4px_4px_0px_0px_#1A1A1A]">
                        Commander
                    </button>
                </div>
            </div>

            {/* RIGHT COLUMN - PREVIEW */}
            <div className="lg:col-span-7 bg-gray-200 p-8 flex flex-col justify-center items-center relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                ></div>

                <div
                    className={`w-[360px] h-[700px] border-[8px] border-ink rounded-[40px] shadow-[20px_20px_0px_0px_rgba(26,26,26,0.15)] relative z-10 flex flex-col overflow-hidden transition-colors duration-500 ${isDark ? 'bg-[#1A1A1A]' : 'bg-white'}`}
                >
                    {/* Preview Header */}
                    <div className={`h-48 p-6 flex flex-col justify-end transition-colors duration-300 relative border-b border-white/10 ${isDark ? 'bg-[#0f1115]' : 'bg-ink'}`}>
                        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest mb-1 relative z-10" style={{ color: config.themeColor }}>Bienvenue chez</span>
                        <h3 className={`text-3xl font-bold text-white mb-2 leading-none relative z-10 ${fontClass}`}>
                            {config.name || "Mon Activité"}
                        </h3>
                        <div className="mt-4 flex gap-2 relative z-10">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-[10px] text-white/80 font-mono">Ouvert aujourd'hui</span>
                        </div>
                    </div>

                    {/* Preview Body */}
                    <div className={`flex-1 p-4 space-y-4 overflow-y-auto scrollbar-hide ${isDark ? 'bg-[#1A1A1A]' : 'bg-gray-50'}`}>

                        {/* Main Action (Calendar) */}
                        {selectedOptions.has('calendar') && (
                            <button
                                className={`w-full py-4 text-white text-sm font-bold uppercase shadow-lg hover:scale-105 transition-transform ${radiusClass} anim-btn-${config.animBtn}`}
                                style={{ backgroundColor: config.themeColor }}
                            >
                                Prendre Rendez-vous
                            </button>
                        )}

                        {/* Blocks */}
                        {selectedOptions.has('services') && (
                            <div className={`p-4 border ${cardBg} ${radiusClass} anim-scroll-${config.animScroll} shadow-sm`}>
                                <div className="flex items-center gap-2 mb-3 border-b border-gray-700/10 pb-2">
                                    <i className="fa-solid fa-list" style={{ color: config.themeColor }}></i>
                                    <span className={`font-bold text-sm ${textColor}`}>Nos Services</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className={subColor}>Coupe Homme</span>
                                        <span className={`font-bold ${textColor}`}>25€</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className={subColor}>Barbe & Soin</span>
                                        <span className={`font-bold ${textColor}`}>15€</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {selectedOptions.has('reviews') && (
                            <div className={`p-4 border ${cardBg} ${radiusClass} anim-scroll-${config.animScroll} shadow-sm text-center`}>
                                <div className="flex justify-center gap-1 text-yellow-400 text-xs mb-2">★★★★★</div>
                                <p className={`text-[10px] italic ${subColor} mb-2`}>"Super service, je recommande à 100% !"</p>
                                <span className={`text-[10px] font-bold ${textColor}`}>- Client Heureux</span>
                            </div>
                        )}

                        {selectedOptions.has('gallery') && (
                            <div className={`grid grid-cols-2 gap-2 anim-scroll-${config.animScroll}`}>
                                <div className={`h-24 bg-gray-300 ${radiusClass} bg-cover bg-center`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=200&q=60')" }}></div>
                                <div className={`h-24 bg-gray-300 ${radiusClass} bg-cover bg-center`} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=200&q=60')" }}></div>
                            </div>
                        )}

                        {selectedOptions.has('faq') && (
                            <div className={`space-y-2 anim-scroll-${config.animScroll}`}>
                                <div className={`p-3 border ${cardBg} ${radiusClass} flex justify-between items-center`}>
                                    <span className={`text-[10px] ${textColor}`}>Puis-je payer en ligne ?</span>
                                    <span className={subColor}>+</span>
                                </div>
                            </div>
                        )}

                        {selectedOptions.has('map') && (
                            <div className={`w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden border border-gray-300 ${radiusClass}`}>
                                <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
                                <i className="fa-solid fa-location-dot text-2xl text-terracotta"></i>
                                <span className="text-[10px] absolute bottom-2 left-2 bg-white px-2 rounded text-black font-bold">Google Maps</span>
                            </div>
                        )}
                    </div>

                    {/* FABs */}
                    <div className="absolute bottom-6 right-6 flex gap-3 z-40 items-end">
                        {selectedOptions.has('whatsapp') && (
                            <button className={`w-14 h-14 bg-green-500 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform ${fabRadius} anim-btn-${config.animBtn}`}>
                                <i className="fa-brands fa-whatsapp text-2xl"></i>
                            </button>
                        )}
                        {selectedOptions.has('phone') && (
                            <button className={`w-14 h-14 bg-blue-600 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform ${fabRadius} anim-btn-${config.animBtn}`}>
                                <i className="fa-solid fa-phone text-xl"></i>
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}