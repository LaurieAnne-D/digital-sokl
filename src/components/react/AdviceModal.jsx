import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    ArcElement
} from 'chart.js';
import { Radar, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    ArcElement
);

const TAB_LABELS = {
    overview: "Vue d'ensemble",
    duel: "Le Duel : Analyse",
    decision: "Assistant de Choix",
    article: "Lecture Complète",
    psychology: "Psychologie",
    data: "Données",
    tech: "Technique",
    tips: "Conseils",
    market: "Le Marché",
    simulator: "Simulateur",
    audit: "Audit Express"
};

// --- FONTS & STYLES ---
// Ensure "DM Serif Display" and "JetBrains Mono" are loaded in Layout.astro

const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[100] flex flex-col bg-paper">
            <div className="relative w-full h-full overflow-y-auto flex flex-col text-ink">
                <button
                    onClick={onClose}
                    className="fixed top-6 right-6 z-[110] w-12 h-12 bg-ink text-white flex items-center justify-center hover:bg-terracotta transition-colors border border-white/20 shadow-lg"
                >
                    <i className="fa-solid fa-xmark text-xl"></i>
                </button>
                {children}
            </div>
        </div>
    );
};

export default function AdviceModal({ article, isOpen, onClose }) {
    console.log("AdviceModal Rendered. Article:", article);
    console.log("TAB_LABELS available:", typeof TAB_LABELS !== 'undefined');

    const [activeTab, setActiveTab] = useState('overview');
    const [duelCategory, setDuelCategory] = useState(article?.content?.tabs?.duel?.categories?.[0]?.id || 'data');
    const [quizAnswers, setQuizAnswers] = useState({});
    const [isPlaying, setIsPlaying] = useState(false);
    const [isDarkModeDemo, setIsDarkModeDemo] = useState(false); // For interactive toggle
    // SEO Article states
    const [selectedIsland, setSelectedIsland] = useState('martinique');
    const [selectedIndustry, setSelectedIndustry] = useState('tourism');
    const [auditChecks, setAuditChecks] = useState({});
    const audioRef = useRef(null);

    // Reset activeTab to first tab when article changes
    useEffect(() => {
        if (article?.content?.tabs) {
            const firstTabKey = Object.keys(article.content.tabs)[0];
            setActiveTab(firstTabKey);
            setDuelCategory(article?.content?.tabs?.duel?.categories?.[0]?.id || 'data');
            setQuizAnswers({});
            setIsPlaying(false);
            setSelectedIsland('martinique');
            setSelectedIndustry('tourism');
            setAuditChecks({});
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        }
    }, [article]);

    // --- AUDIO HANDLING ---
    const toggleAudio = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    // --- CHART CONFIG (Brutalist Style) ---
    const radarOptions = {
        scales: {
            r: {
                angleLines: { display: true, color: '#e5e5e5' },
                grid: { color: '#e5e5e5' },
                pointLabels: {
                    font: { family: 'JetBrains Mono', size: 11 },
                    color: '#1A1A1A'
                },
                ticks: { display: false, backdropColor: 'transparent' },
                suggestedMin: 0,
                suggestedMax: 10,
            }
        },
        plugins: {
            legend: {
                display: false // We use a custom legend below
            }
        },
        maintainAspectRatio: false,
        elements: {
            line: { borderWidth: 2 }
        }
    };

    // Adapted Radar Data with Brutalist Colors
    const radarData = useMemo(() => {
        if (!article?.content?.tabs?.overview?.radarData) return { labels: [], datasets: [] };

        const originalData = article.content.tabs.overview.radarData;
        return {
            ...originalData,
            datasets: originalData.datasets.map(ds => ({
                ...ds,
                borderColor: ds.label === 'Excel' ? '#1A1A1A' : '#E05D3A', // Ink vs Terracotta
                backgroundColor: ds.label === 'Excel' ? 'rgba(26, 26, 26, 0.1)' : 'rgba(224, 93, 58, 0.2)',
                pointBackgroundColor: ds.label === 'Excel' ? '#1A1A1A' : '#E05D3A',
                pointBorderColor: '#fff',
                borderWidth: 2,
            }))
        };
    }, [article]);

    const currentDuel = article?.content?.tabs?.duel?.categories?.find(c => c.id === duelCategory);

    const barData = useMemo(() => ({
        labels: ['Excel', 'Notion'],
        datasets: [{
            label: 'Score',
            data: currentDuel ? currentDuel.scores : [0, 0],
            backgroundColor: ['#E05D3A', '#1A1A1A'], // Excel (Orange), Notion (Black)
            borderColor: '#1A1A1A',
            borderWidth: 1,
            borderRadius: 0, // Sharp edges
        }]
    }), [duelCategory, currentDuel]);

    const barOptions = {
        indexAxis: 'y',
        scales: {
            x: { beginAtZero: true, max: 100, display: false },
            y: {
                grid: { display: false },
                ticks: {
                    font: { family: 'DM Serif Display', size: 14 },
                    color: '#1A1A1A'
                }
            }
        },
        plugins: { legend: { display: false } },
        maintainAspectRatio: false
    };

    // --- QUIZ LOGIC ---
    const handleQuizChange = (qId, value) => {
        setQuizAnswers(prev => ({ ...prev, [qId]: value }));
    };

    const quizScore = useMemo(() => {
        let score = 0; // -4 (Excel) to +4 (Notion)
        let answered = 0;
        Object.values(quizAnswers).forEach(val => {
            if (val === 'excel') score -= 1;
            if (val === 'notion') score += 1;
            if (val !== '0') answered++;
        });
        const percentage = ((score + 4) / 8) * 100;
        return { percentage, answered };
    }, [quizAnswers]);

    const renderQuizResult = () => {
        if (quizScore.answered < 2) return "Continuez à répondre...";
        if (quizScore.percentage < 30) return <><span className='text-ink bg-acid px-2'>Team Excel</span>. Vous avez besoin de puissance brute.</>;
        if (quizScore.percentage > 70) return <><span className='text-white bg-ink px-2'>Team Notion</span>. Organisation et flexibilité avant tout.</>;
        return <><span className='text-terracotta border-b-2 border-terracotta'>Hybride</span>. Utilisez Excel pour les calculs, Notion pour gérer.</>;
    };

    // --- SEO SIMULATOR LOGIC ---
    const simulatorData = useMemo(() => {
        const data = article?.content?.tabs?.simulator?.data;
        if (!data || !data[selectedIsland] || !data[selectedIsland][selectedIndustry]) return null;
        return data[selectedIsland][selectedIndustry];
    }, [article, selectedIsland, selectedIndustry]);

    const simulatorBarData = useMemo(() => {
        if (!simulatorData) return { labels: [], datasets: [] };
        return {
            labels: simulatorData.keywords,
            datasets: [{
                label: 'Recherches Mensuelles',
                data: simulatorData.volumes,
                backgroundColor: '#1A1A1A',
                borderRadius: 0
            }]
        };
    }, [simulatorData]);

    // --- AUDIT LOGIC ---
    const handleAuditCheck = (id) => {
        setAuditChecks(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const auditScore = useMemo(() => {
        const checklist = article?.content?.tabs?.audit?.checklist || [];
        let total = 0;
        checklist.forEach(item => {
            if (auditChecks[item.id]) total += item.weight;
        });
        return Math.min(total, 100);
    }, [auditChecks, article]);

    const getAuditFeedback = () => {
        const messages = article?.content?.tabs?.audit?.feedbackMessages || {};
        if (auditScore < 30) return messages.low || "Complétez la checklist.";
        if (auditScore < 60) return messages.medium || "Progressez...";
        if (auditScore < 90) return messages.good || "Très bien !";
        return messages.excellent || "Expert !";
    };

    // --- RENDER SAFETY ---
    if (!article || !isOpen) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            {/* HEADER - HERO SECTION */}
            <header className="min-h-[40vh] w-full bg-ink relative overflow-hidden flex items-end">
                <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
                </div>

                <div className="container mx-auto px-6 border-x border-white/10 pb-12 relative z-10 w-full max-w-7xl text-left">
                    <span className="text-acid font-mono text-xs uppercase tracking-widest mb-4 block">
                        {article.tags.join(' • ')}
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight max-w-4xl">
                        {article.title}
                    </h1>
                    <div className="flex flex-col md:flex-row md:items-end gap-6 mt-6">
                        <div className="flex items-center gap-4 text-gray-400 font-mono text-xs">
                            <span>{article.date}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* AUDIO PLAYER & CONTENT CONTAINER */}
            <div className="flex-grow bg-paper relative z-20 pt-12 pb-24">

                {/* Stick out slightly from header if desired, or just inside padding */}
                <div className="max-w-4xl mx-auto px-6">

                    {/* AUDIO */}
                    <div className="mb-12 p-4 border border-ink bg-white shadow-[4px_4px_0px_0px_#1A1A1A] flex items-center gap-4 max-w-2xl transform -translate-y-16">
                        <button
                            onClick={toggleAudio}
                            className="w-10 h-10 bg-terracotta text-white flex-shrink-0 flex items-center justify-center hover:bg-ink transition-colors"
                        >
                            <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-xs`}></i>
                        </button>
                        <div className="flex-grow flex flex-col justify-center h-full py-1">
                            <span className="text-[8px] font-bold uppercase text-gray-400 tracking-widest leading-none mb-1">Podcast IA</span>
                            <span className="text-xs font-bold text-ink font-mono leading-none">Écouter le résumé</span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 ml-auto">
                            <div className="w-20 h-0.5 bg-gray-200 rounded-full overflow-hidden relative">
                                <div className={`absolute left-0 top-0 bottom-0 bg-ink transition-all duration-300 ${isPlaying ? 'w-full animate-pulse' : 'w-1/3'}`}></div>
                            </div>
                        </div>
                        <audio ref={audioRef} src={article.audioSrc} className="hidden" onEnded={() => setIsPlaying(false)} />
                    </div>

                    {/* TABS NAVIGATION */}
                    <nav className="flex justify-center flex-wrap gap-4 mb-12 border-b border-ink/10 pb-8">
                        {article && article.content && article.content.tabs && Object.keys(article.content.tabs).map(tabKey => (
                            <button
                                key={tabKey}
                                onClick={() => setActiveTab(tabKey)}
                                className={`py-3 px-6 text-xs uppercase tracking-widest font-bold border transition-all duration-200 ${activeTab === tabKey
                                    ? 'bg-ink text-white border-ink shadow-none transform-none'
                                    : 'bg-white text-ink border-ink hover:bg-acid hover:shadow-[4px_4px_0px_0px_#1A1A1A] hover:-translate-y-0.5'
                                    }`}
                            >
                                {TAB_LABELS[tabKey] || tabKey}
                            </button>
                        ))}
                    </nav>

                    {/* MAIN CONTENT AREA */}
                    <main className="w-full">

                        {/* OVERVIEW TAB */}
                        {activeTab === 'overview' && (
                            <div className="bg-white border border-ink p-8 shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="mb-8 border-b border-gray-200 pb-6">
                                    <h2 className="text-3xl font-serif text-ink mb-2">Philosophies Opposées.</h2>
                                    <p className="text-gray-600 text-sm leading-relaxed font-mono">
                                        Cette section compare l'ADN des deux outils. Excel est le maître du calcul et de la donnée structurée. Notion est le pionnier de la flexibilité sémantique.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                                    <div className="order-2 md:order-1">
                                        <div className="relative h-[300px] md:h-[350px]">
                                            <Radar data={radarData} options={radarOptions} />
                                        </div>

                                        {/* CUSTOM LEGEND */}
                                        <div className="flex justify-center items-center gap-6 mt-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-12 h-4 border-2 border-ink bg-gray-100"></div>
                                                <span className="font-mono text-sm text-gray-600">Excel</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-12 h-4 border-2 border-terracotta bg-[#E05D3A]/20"></div>
                                                <span className="font-mono text-sm text-gray-600">Notion</span>
                                            </div>
                                        </div>
                                        <p className="text-center font-mono text-[10px] text-gray-400 uppercase tracking-widest mt-6">
                                            Comparaison sur échelle de 1 à 10
                                        </p>
                                    </div>

                                    <div className="order-1 md:order-2 space-y-6">
                                        {/* EXCEL CARD */}
                                        <div className="bg-paper border border-ink p-6 relative group hover:-translate-y-1 transition-transform">
                                            <div className="absolute top-0 right-0 bg-ink text-white text-[10px] px-2 py-1 font-bold">DATA</div>
                                            <h3 className="font-serif text-2xl text-ink mb-2">Excel</h3>
                                            <p className="text-xs text-gray-600 font-mono">
                                                <strong>La Grille de Puissance.</strong> Idéal pour l'analyse financière, le traitement de données lourdes +10k lignes et les modèles mathématiques. Outil "Vertical".
                                            </p>
                                        </div>
                                        {/* NOTION CARD */}
                                        <div className="bg-paper border border-ink p-6 relative group hover:-translate-y-1 transition-transform">
                                            <div className="absolute top-0 right-0 bg-terracotta text-white text-[10px] px-2 py-1 font-bold">WIKI</div>
                                            <h3 className="font-serif text-2xl text-ink mb-2">Notion</h3>
                                            <p className="text-xs text-gray-600 font-mono">
                                                <strong>Le LEGO Numérique.</strong> Idéal pour la gestion de connaissances, le suivi de projets et les relations. Outil "Horizontal".
                                            </p>
                                        </div>

                                        {/* VERDICT RAPIDE */}
                                        <div className="bg-[#fbffda] border border-ink p-6 relative">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="text-lg">💡</span>
                                                <h4 className="font-bold text-ink text-xs uppercase tracking-widest">Le Verdict Rapide</h4>
                                            </div>
                                            <p className="text-xs text-gray-600 font-mono leading-relaxed">
                                                Survolez le graphique. Si vous devez <strong>calculer</strong>, prenez Excel. Si vous devez <strong>organiser</strong>, prenez Notion.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* BOTTOM STATS */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-dashed border-ink/20">
                                    <div className="text-center">
                                        <div className="text-2xl mb-2">🧮</div>
                                        <h4 className="font-bold text-ink uppercase tracking-widest text-xs">Formules</h4>
                                        <p className="text-xs text-gray-500 mt-2 font-mono">Excel : 450+<br />Notion : ~100</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl mb-2">🎨</div>
                                        <h4 className="font-bold text-ink uppercase tracking-widest text-xs">Design</h4>
                                        <p className="text-xs text-gray-500 mt-2 font-mono">Excel : Austère<br />Notion : Minimaliste</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl mb-2">🤝</div>
                                        <h4 className="font-bold text-ink uppercase tracking-widest text-xs">Collab</h4>
                                        <p className="text-xs text-gray-500 mt-2 font-mono">Excel : Fichier<br />Notion : Temps réel</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* DUEL TAB */}
                        {activeTab === 'duel' && (
                            <div className="animate-fade-in">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-serif text-ink mb-2">Analyse Approfondie.</h2>
                                    <p className="text-gray-600 text-sm font-mono">// Comprendre les nuances techniques.</p>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                    {/* Sidebar */}
                                    <div className="lg:col-span-4 flex flex-col gap-3">
                                        {article.content.tabs.duel.categories.map(cat => (
                                            <button
                                                key={cat.id}
                                                onClick={() => setDuelCategory(cat.id)}
                                                className={`w-full text-left p-4 border border-ink font-bold text-xs uppercase tracking-widest transition-all ${duelCategory === cat.id
                                                    ? 'bg-ink text-white shadow-[4px_4px_0px_0px_#CCFF00] translate-x-1'
                                                    : 'bg-white text-ink hover:bg-paper'
                                                    }`}
                                            >
                                                <span className="mr-2 opacity-50">#</span> {cat.name}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Content */}
                                    <div className="lg:col-span-8">
                                        <div className="bg-white border border-ink p-8 shadow-[8px_8px_0px_0px_#1A1A1A] h-full flex flex-col">
                                            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                                                <h3 className="text-2xl font-serif text-ink">{currentDuel.title}</h3>
                                                <span className={`px-3 py-1 border text-[10px] font-bold uppercase tracking-widest ${currentDuel.winner.includes('Notion') ? 'bg-ink text-acid border-ink' :
                                                    currentDuel.winner.includes('Excel') ? 'bg-terracotta text-white border-terracotta' :
                                                        'bg-gray-200 text-ink border-gray-200'
                                                    }`}>
                                                    Vainqueur : {currentDuel.winner}
                                                </span>
                                            </div>

                                            <div className="flex-grow space-y-8">
                                                <p className="text-gray-600 text-sm leading-relaxed font-mono">
                                                    {currentDuel.desc}
                                                </p>

                                                <div className="grid grid-cols-2 gap-6">
                                                    <div className="bg-paper p-4 border border-ink">
                                                        <h4 className="font-bold text-ink text-xs uppercase mb-4 border-b-ink pb-2">Excel</h4>
                                                        <ul className="text-xs text-gray-600 space-y-3 font-mono">
                                                            {(currentDuel.excelPoints || []).map((p, i) => <li key={i}>• {p}</li>)}
                                                        </ul>
                                                    </div>
                                                    <div className="bg-paper p-4 border border-ink">
                                                        <h4 className="font-bold text-ink text-xs uppercase mb-4 border-b-ink pb-2">Notion</h4>
                                                        <ul className="text-xs text-gray-600 space-y-3 font-mono">
                                                            {(currentDuel.notionPoints || []).map((p, i) => <li key={i}>• {p}</li>)}
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="mt-4 pt-4 border-t border-gray-200">
                                                    <h4 className="text-[10px] font-bold text-gray-400 mb-4 uppercase tracking-widest">Score de performance</h4>
                                                    <div className="h-32">
                                                        <Bar data={barData} options={barOptions} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* DECISION TAB */}
                        {activeTab === 'decision' && (
                            <div className="bg-white border border-ink p-8 max-w-3xl mx-auto shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="text-center mb-10">
                                    <h2 className="text-3xl font-serif text-ink mb-2">Lequel est fait pour vous ?</h2>
                                    <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">Algorithme de décision v1.0</p>
                                </div>

                                <div className="space-y-8">
                                    {[
                                        {
                                            id: 'q1', label: '01. Quel est votre objectif principal ?', options: [
                                                { val: 'excel', text: 'Analyse financière / Comptabilité' },
                                                { val: 'notion', text: 'Gestion de connaissances / Wiki' },
                                                { val: 'notion', text: 'Gestion de tâches et projets' },
                                                { val: 'excel', text: 'Traitement de grandes listes de données' }
                                            ]
                                        },
                                        {
                                            id: 'q2', label: "02. Avez-vous besoin d'imprimer (A4) ?", options: [
                                                { val: 'excel', text: 'Oui, souvent (Format A4 précis)' },
                                                { val: 'notion', text: 'Rarement / Jamais' }
                                            ]
                                        },
                                        {
                                            id: 'q3', label: "03. Tolérance à la complexité visuelle ?", options: [
                                                { val: 'notion', text: "J'aime le vide, le propre, le design" },
                                                { val: 'excel', text: "Je veux voir un maximum de données" }
                                            ]
                                        },
                                        {
                                            id: 'q4', label: "04. Usage Mobile ?", options: [
                                                { val: 'notion', text: "Oui, j'ai besoin d'une app fluide" },
                                                { val: 'excel', text: "Non, je travaille sur PC principalement" }
                                            ]
                                        }
                                    ].map(q => (
                                        <div key={q.id}>
                                            <label className="block text-xs font-bold text-ink uppercase tracking-widest mb-3 text-left">{q.label}</label>
                                            <select
                                                className="w-full border border-ink p-4 bg-paper focus:bg-white transition-colors font-mono text-sm outline-none"
                                                onChange={(e) => handleQuizChange(q.id, e.target.value)}
                                                value={quizAnswers[q.id] || "0"}
                                            >
                                                <option value="0">Sélectionnez...</option>
                                                {q.options.map(opt => <option key={opt.text} value={opt.val}>{opt.text}</option>)}
                                            </select>
                                        </div>
                                    ))}
                                </div>

                                {/* RESULT AREA */}
                                <div className={`mt-12 pt-8 border-t border-ink transition-opacity duration-500 ${quizScore.answered > 0 ? 'opacity-100' : 'opacity-50'}`}>
                                    <h3 className="text-center font-bold text-xs uppercase tracking-widest text-gray-400 mb-6">Recommandation</h3>

                                    <div className="relative py-4">
                                        <div className="flex justify-between text-[10px] font-bold text-ink uppercase mb-2 font-mono">
                                            <span>100% Excel</span>
                                            <span>Hybride</span>
                                            <span>100% Notion</span>
                                        </div>
                                        <div className="h-6 bg-paper border border-ink relative overflow-hidden">
                                            <div
                                                className="h-full bg-ink transition-all duration-700 ease-out absolute left-0 top-0"
                                                style={{ width: `${quizScore.percentage}%` }}
                                            ></div>
                                        </div>
                                        <div
                                            className="absolute top-10 w-1 h-3 bg-acid border border-ink transition-all duration-700 ease-out z-10"
                                            style={{ left: `${quizScore.percentage}%`, transform: 'translateX(-50%)' }}
                                        ></div>
                                    </div>

                                    <p className="text-center mt-6 text-xl font-serif text-ink">
                                        {renderQuizResult()}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* PSYCHOLOGY TAB (Dark Mode Article) */}
                        {activeTab === 'psychology' && article?.content?.tabs?.psychology && (
                            <div className="bg-white border border-ink p-8 shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="mb-8 border-b border-gray-200 pb-6">
                                    <h2 className="text-3xl font-serif text-ink mb-2">{article.content.tabs.psychology.heroText}</h2>
                                    <p className="text-gray-600 text-sm leading-relaxed font-mono mb-4">
                                        {article.content.tabs.psychology.description}
                                    </p>
                                    {article.content.tabs.psychology.instructions && (
                                        <p className="text-gray-600 text-sm leading-relaxed font-mono">
                                            <strong>Expérience Interactive :</strong> {article.content.tabs.psychology.instructions}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col lg:flex-row gap-8 items-start bg-paper p-8 border border-ink">

                                    {/* Controls Panel */}
                                    <div className="w-full lg:w-1/3 space-y-6">
                                        <div className="bg-white p-6 border border-ink shadow-[4px_4px_0px_0px_#1A1A1A]">
                                            <h3 className="font-bold text-ink text-xs uppercase tracking-widest mb-2">Panneau de Contrôle</h3>
                                            <p className="text-xs text-gray-500 font-mono mb-4">Basculez entre les modes pour observer le changement de focus visuel.</p>

                                            <label className="flex items-center cursor-pointer">
                                                <div className="relative">
                                                    <input
                                                        type="checkbox"
                                                        className="sr-only"
                                                        checked={isDarkModeDemo}
                                                        onChange={() => setIsDarkModeDemo(!isDarkModeDemo)}
                                                    />
                                                    <div className={`block w-14 h-8 rounded-full transition duration-300 ${isDarkModeDemo ? 'bg-ink' : 'bg-gray-300'}`}></div>
                                                    <div
                                                        className={`absolute top-1 w-6 h-6 rounded-full transition duration-300 shadow-sm flex items-center justify-center text-xs ${isDarkModeDemo ? 'left-7 bg-ink text-white' : 'left-1 bg-white'}`}
                                                    >
                                                        {isDarkModeDemo ? '🌙' : '☀️'}
                                                    </div>
                                                </div>
                                                <div className="ml-3 text-ink font-bold text-sm">{isDarkModeDemo ? 'Mode Sombre' : 'Mode Clair'}</div>
                                            </label>
                                        </div>

                                        {article.content.tabs.psychology.observation && (
                                            <div className="bg-[#fbffda] p-4 border border-ink">
                                                <h4 className="text-ink font-bold text-xs uppercase tracking-widest mb-1 flex items-center gap-2">
                                                    <span>💡</span> Observation Clé
                                                </h4>
                                                <p className="text-ink text-xs font-mono">
                                                    {article.content.tabs.psychology.observation}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Product Card Demo */}
                                    <div className="w-full lg:w-2/3 flex justify-center">
                                        <div
                                            className={`w-full max-w-sm overflow-hidden border-2 transition-all duration-500 shadow-lg ${isDarkModeDemo
                                                ? 'bg-slate-900 border-slate-700 shadow-indigo-500/20'
                                                : 'bg-white border-ink'
                                                }`}
                                        >
                                            <div className={`h-48 flex items-center justify-center relative overflow-hidden ${isDarkModeDemo ? 'bg-slate-800' : 'bg-gray-100'}`}>
                                                <div className="text-6xl">⌚</div>
                                                <div className="absolute top-4 right-4 bg-terracotta text-white text-xs font-bold px-2 py-1">-20%</div>
                                            </div>
                                            <div className="p-6">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <h3 className={`text-xl font-bold transition-colors duration-500 ${isDarkModeDemo ? 'text-white' : 'text-ink'}`}>Chronographe X1</h3>
                                                        <p className={`text-sm transition-colors duration-500 ${isDarkModeDemo ? 'text-gray-400' : 'text-gray-500'}`}>Édition Limitée Titane</p>
                                                    </div>
                                                    <span className="text-lg font-bold text-emerald-500">299 €</span>
                                                </div>
                                                <p className={`text-sm mb-6 mt-2 transition-colors duration-500 ${isDarkModeDemo ? 'text-gray-300' : 'text-gray-600'}`}>
                                                    Conçu pour l'élégance et la performance. Un écran OLED vibrant et une autonomie de 7 jours.
                                                </p>
                                                <button className="w-full bg-terracotta hover:bg-ink text-white font-bold py-3 transition shadow-lg">
                                                    Ajouter au panier
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* DATA TAB (Dark Mode Article) */}
                        {activeTab === 'data' && article?.content?.tabs?.data && (
                            <div className="bg-white border border-ink p-8 shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="mb-8 border-b border-gray-200 pb-6">
                                    <h2 className="text-3xl font-serif text-ink mb-2">{article.content.tabs.data.heroText}</h2>
                                    <p className="text-gray-600 text-sm leading-relaxed font-mono">
                                        {article.content.tabs.data.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {article.content.tabs.data.charts?.map((chart, idx) => (
                                        <div key={idx} className="bg-paper p-6 border border-ink">
                                            <h3 className="font-bold text-ink text-xs uppercase tracking-widest mb-1">{chart.title}</h3>
                                            {chart.source && (
                                                <p className="text-[10px] text-gray-400 font-mono mb-4">{chart.source}</p>
                                            )}
                                            <div className="h-[250px] relative">
                                                {chart.type === 'doughnut' && (
                                                    <Doughnut
                                                        data={chart.data}
                                                        options={{
                                                            plugins: { legend: { position: 'bottom', labels: { font: { family: 'JetBrains Mono', size: 10 } } } },
                                                            maintainAspectRatio: false
                                                        }}
                                                    />
                                                )}
                                                {chart.type === 'bar' && (
                                                    <Bar
                                                        data={chart.data}
                                                        options={{
                                                            plugins: { legend: { display: false } },
                                                            maintainAspectRatio: false,
                                                            scales: { y: { beginAtZero: true, grid: { color: '#e5e5e5' } }, x: { grid: { display: false } } }
                                                        }}
                                                    />
                                                )}
                                            </div>
                                            {chart.analysis && (
                                                <div className="mt-4 p-3 bg-white border border-ink/20 text-xs text-ink/80 font-mono">
                                                    <span className="font-bold text-ink">Analyse :</span> {chart.analysis}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* TECH TAB (Dark Mode Article) */}
                        {activeTab === 'tech' && article?.content?.tabs?.tech && (
                            <div className="bg-white border border-ink p-8 shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="mb-8 border-b border-gray-200 pb-6">
                                    <h2 className="text-3xl font-serif text-ink mb-2">{article.content.tabs.tech.heroText}</h2>
                                    <p className="text-gray-600 text-sm leading-relaxed font-mono">
                                        {article.content.tabs.tech.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    {/* Battery Chart Card */}
                                    <div className="col-span-1 lg:col-span-2 bg-ink text-white p-8 border border-ink relative overflow-hidden">
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="text-3xl">🔋</span>
                                                <h3 className="text-xl font-bold">Économie d'Énergie</h3>
                                            </div>
                                            <p className="text-gray-400 font-mono text-xs mb-6">Consommation batterie sur écran OLED (100% Luminosité)</p>

                                            {article.content.tabs.tech.charts?.map((chart, idx) => (
                                                <div key={idx} className="h-[200px]">
                                                    <Bar
                                                        data={chart.data}
                                                        options={{
                                                            indexAxis: 'y',
                                                            plugins: { legend: { display: false } },
                                                            maintainAspectRatio: false,
                                                            scales: {
                                                                x: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                                                                y: { grid: { display: false }, ticks: { color: 'white', font: { weight: 'bold', size: 11 } } }
                                                            }
                                                        }}
                                                    />
                                                </div>
                                            ))}

                                            <div className="mt-6 p-4 bg-white/10 border border-white/20">
                                                <p className="text-sm text-gray-300 font-mono">
                                                    <strong className="text-acid">-60%</strong> de consommation batterie en moyenne sur les interfaces sombres (OLED).
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Health Card */}
                                    <div className="bg-[#fbffda] p-8 border border-ink flex flex-col justify-center">
                                        <div className="text-4xl mb-4">👁️</div>
                                        <h3 className="text-xl font-bold text-ink mb-3">{article.content.tabs.tech.healthTitle}</h3>
                                        <p className="text-ink/80 text-sm font-mono mb-6 leading-relaxed">
                                            {article.content.tabs.tech.healthText}
                                        </p>
                                        <div className="bg-white p-4 border border-ink/20">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-bold text-ink">{article.content.tabs.tech.healthStatLabel}</span>
                                                <span className="text-xs font-bold text-emerald-600">{article.content.tabs.tech.healthStat}</span>
                                            </div>
                                            <div className="w-full bg-gray-200 h-2">
                                                <div className="bg-emerald-500 h-2" style={{ width: '88%' }}></div>
                                            </div>
                                            <p className="text-[10px] text-gray-500 mt-2 font-mono">{article.content.tabs.tech.healthStatDesc}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TIPS TAB (Dark Mode Article) */}
                        {activeTab === 'tips' && article?.content?.tabs?.tips && (
                            <div className="bg-white border border-ink p-8 shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="mb-8 border-b border-gray-200 pb-6 text-center">
                                    <h2 className="text-3xl font-serif text-ink mb-2">{article.content.tabs.tips.heroText}</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {article.content.tabs.tips.items?.map((tip, idx) => {
                                        const colorClasses = {
                                            terracotta: 'border-t-terracotta',
                                            acid: 'border-t-[#E0FF4F]',
                                            ink: 'border-t-ink'
                                        };
                                        return (
                                            <div
                                                key={idx}
                                                className={`bg-paper p-6 border border-ink border-t-4 ${colorClasses[tip.color] || 'border-t-ink'}`}
                                            >
                                                <h4 className="font-bold text-ink mb-2 text-sm">{tip.title}</h4>
                                                <p className="text-xs text-ink/70 font-mono leading-relaxed">{tip.description}</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* MARKET TAB (SEO Article) */}
                        {activeTab === 'market' && article?.content?.tabs?.market && (
                            <div className="bg-white border border-ink p-8 shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="mb-8 border-b border-gray-200 pb-6">
                                    <h2 className="text-3xl font-serif text-ink mb-2">{article.content.tabs.market.heroText}</h2>
                                    <p className="text-gray-600 text-sm leading-relaxed font-mono">
                                        {article.content.tabs.market.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    {/* Insights Cards */}
                                    <div className="space-y-6">
                                        {article.content.tabs.market.insights?.map((insight, idx) => (
                                            <div key={idx} className={`bg-paper p-6 border border-ink ${insight.color === 'teal' ? 'border-l-4 border-l-ink' : 'border-l-4 border-l-terracotta'}`}>
                                                <div className="flex items-center gap-3 mb-2">
                                                    <span className="text-2xl">{insight.icon}</span>
                                                    <h3 className="font-bold text-ink">{insight.title}</h3>
                                                </div>
                                                <p className="text-sm text-gray-600 font-mono">{insight.text}</p>
                                            </div>
                                        ))}

                                        {article.content.tabs.market.factBox && (
                                            <div className="bg-[#fbffda] p-6 border border-ink">
                                                <h4 className="font-bold text-ink text-xs uppercase tracking-widest mb-2">
                                                    💡 {article.content.tabs.market.factBox.title}
                                                </h4>
                                                <p className="text-sm text-ink/80 font-mono">{article.content.tabs.market.factBox.text}</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Device Chart */}
                                    <div className="bg-paper p-6 border border-ink">
                                        <h4 className="font-bold text-ink text-xs uppercase tracking-widest mb-4">
                                            {article.content.tabs.market.deviceChart?.title}
                                        </h4>
                                        <div className="h-[280px]">
                                            <Doughnut
                                                data={article.content.tabs.market.deviceChart?.data}
                                                options={{
                                                    plugins: { legend: { position: 'bottom', labels: { font: { family: 'JetBrains Mono', size: 11 } } } },
                                                    maintainAspectRatio: false,
                                                    cutout: '60%'
                                                }}
                                            />
                                        </div>
                                        <p className="text-center text-xs text-gray-500 font-mono mt-4">
                                            80% du trafic provient du mobile
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* SIMULATOR TAB (SEO Article) */}
                        {activeTab === 'simulator' && article?.content?.tabs?.simulator && (
                            <div className="animate-fade-in">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-serif text-ink mb-2">{article.content.tabs.simulator.heroText}</h2>
                                    <p className="text-gray-600 text-sm font-mono">{article.content.tabs.simulator.description}</p>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    {/* Config Panel */}
                                    <div className="bg-white border border-ink p-6 shadow-[4px_4px_0px_0px_#1A1A1A] h-fit">
                                        <h3 className="font-bold text-ink text-xs uppercase tracking-widest mb-6 pb-2 border-b border-ink/20">Configuration</h3>

                                        <label className="block text-xs font-bold text-ink uppercase tracking-widest mb-2">Votre Localisation</label>
                                        <select
                                            value={selectedIsland}
                                            onChange={(e) => setSelectedIsland(e.target.value)}
                                            className="w-full p-3 border border-ink bg-paper mb-6 font-mono text-sm focus:bg-white transition-colors outline-none"
                                        >
                                            {article.content.tabs.simulator.islands?.map(island => (
                                                <option key={island.value} value={island.value}>{island.label}</option>
                                            ))}
                                        </select>

                                        <label className="block text-xs font-bold text-ink uppercase tracking-widest mb-2">Secteur d'Activité</label>
                                        <select
                                            value={selectedIndustry}
                                            onChange={(e) => setSelectedIndustry(e.target.value)}
                                            className="w-full p-3 border border-ink bg-paper mb-6 font-mono text-sm focus:bg-white transition-colors outline-none"
                                        >
                                            {article.content.tabs.simulator.industries?.map(ind => (
                                                <option key={ind.value} value={ind.value}>{ind.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Results */}
                                    <div className="lg:col-span-2 space-y-6">
                                        <div className="bg-white border border-ink p-6 shadow-[8px_8px_0px_0px_#1A1A1A]">
                                            <h4 className="font-bold text-ink text-xs uppercase tracking-widest mb-4">
                                                📊 Volume de Recherche Mensuel Estimé
                                            </h4>
                                            <div className="h-[300px]">
                                                <Bar
                                                    data={simulatorBarData}
                                                    options={{
                                                        indexAxis: 'y',
                                                        plugins: { legend: { display: false } },
                                                        maintainAspectRatio: false,
                                                        scales: {
                                                            x: { grid: { color: '#e5e5e5' } },
                                                            y: { grid: { display: false }, ticks: { font: { family: 'JetBrains Mono', size: 10 } } }
                                                        }
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {simulatorData && (
                                            <div className="bg-[#fbffda] p-6 border border-ink">
                                                <h4 className="font-bold text-ink mb-2 flex items-center gap-2">
                                                    <span>💡</span> Conseil pour {selectedIsland.charAt(0).toUpperCase() + selectedIsland.slice(1)}
                                                </h4>
                                                <p className="text-sm text-ink/80 font-mono mb-4">{simulatorData.advice}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {simulatorData.keywords.map((kw, idx) => (
                                                        <span key={idx} className="bg-white text-ink px-3 py-1 text-xs font-mono border border-ink">
                                                            {kw}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* AUDIT TAB (SEO Article) */}
                        {activeTab === 'audit' && article?.content?.tabs?.audit && (
                            <div className="animate-fade-in">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-serif text-ink mb-2">{article.content.tabs.audit.heroText}</h2>
                                    <p className="text-gray-600 text-sm font-mono">{article.content.tabs.audit.description}</p>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    {/* Score Panel */}
                                    <div className="bg-ink text-white p-8 border border-ink shadow-[8px_8px_0px_0px_#E05D3A] relative overflow-hidden">
                                        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/5 rounded-full"></div>
                                        <h3 className="text-xl font-bold mb-6 relative z-10">Votre Score Santé SEO</h3>

                                        <div className="flex items-center gap-8 relative z-10">
                                            <div className="w-32 h-32 relative">
                                                <Doughnut
                                                    data={{
                                                        labels: ['Score', 'Reste'],
                                                        datasets: [{
                                                            data: [auditScore, 100 - auditScore],
                                                            backgroundColor: [
                                                                auditScore < 50 ? '#E05D3A' : (auditScore < 80 ? '#E0FF4F' : '#10B981'),
                                                                'rgba(255,255,255,0.1)'
                                                            ],
                                                            borderWidth: 0
                                                        }]
                                                    }}
                                                    options={{
                                                        cutout: '75%',
                                                        plugins: { legend: { display: false }, tooltip: { enabled: false } },
                                                        maintainAspectRatio: false
                                                    }}
                                                />
                                                <div className={`absolute inset-0 flex items-center justify-center font-bold text-2xl ${auditScore < 50 ? 'text-terracotta' : (auditScore < 80 ? 'text-acid' : 'text-emerald-400')}`}>
                                                    {auditScore}%
                                                </div>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-white/80 text-sm font-mono">{getAuditFeedback()}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Checklist */}
                                    <div className="bg-white border border-ink p-6 shadow-[4px_4px_0px_0px_#1A1A1A]">
                                        <h3 className="font-bold text-ink text-xs uppercase tracking-widest mb-6 pb-2 border-b border-ink/20">
                                            Checklist d'Optimisation
                                        </h3>
                                        <div className="space-y-3">
                                            {article.content.tabs.audit.checklist?.map(item => (
                                                <div
                                                    key={item.id}
                                                    onClick={() => handleAuditCheck(item.id)}
                                                    className={`flex items-start gap-3 p-3 border cursor-pointer transition-all ${auditChecks[item.id] ? 'bg-[#fbffda] border-ink' : 'bg-paper border-gray-200 hover:border-ink'}`}
                                                >
                                                    <div className={`w-5 h-5 border-2 flex-shrink-0 flex items-center justify-center transition-colors ${auditChecks[item.id] ? 'bg-ink border-ink text-white' : 'border-gray-300'}`}>
                                                        {auditChecks[item.id] && <i className="fa-solid fa-check text-xs"></i>}
                                                    </div>
                                                    <span className={`text-sm font-mono ${auditChecks[item.id] ? 'text-ink' : 'text-gray-600'}`}>
                                                        {item.text}
                                                    </span>
                                                    <span className="ml-auto text-xs font-bold text-gray-400">+{item.weight}%</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ARTICLE TEXT TAB */}
                        {activeTab === 'article' && article?.content?.sections && (
                            <div className="bg-white border border-ink p-8 md:p-12 max-w-4xl mx-auto shadow-[8px_8px_0px_0px_#1A1A1A] animate-fade-in">
                                <div className="prose prose-ink prose-lg mx-auto">
                                    {/* Intro */}
                                    <p className="font-serif text-xl leading-relaxed mb-8 first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
                                        {article.content.intro}
                                    </p>

                                    {article.content.sections.map((section, idx) => (
                                        <div key={idx} className="mb-10">
                                            <h3 className="font-serif text-2xl mb-4 text-ink border-l-4 border-terracotta pl-4">{section.title}</h3>
                                            <p className="text-ink/80 leading-7 font-sans text-base">{section.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </main>
                </div>
            </div>

            {/* FOOTER */}
            <footer className="bg-paper py-12 border-t border-ink">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">
                        Généré par Gemini • Données 2026
                    </p>
                    <div className="flex justify-center space-x-6 mt-6 opacity-50 hover:opacity-100 transition-opacity">
                        <div className="w-8 h-8 bg-ink text-white flex items-center justify-center text-xs font-bold">EX</div>
                        <div className="w-8 h-8 bg-white border border-ink text-ink flex items-center justify-center text-xs font-bold">VS</div>
                        <div className="w-8 h-8 bg-ink text-white flex items-center justify-center text-xs font-bold">NO</div>
                    </div>
                </div>
            </footer>
        </Modal>
    );
}
