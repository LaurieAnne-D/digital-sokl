import { useState } from 'react';

const questions = [
    { id: 1, text: "Chargement < 3 sec sur mobile 4G ?" },
    { id: 2, text: "Le numéro de téléphone est cliquable ?" },
    { id: 3, text: "Promesse claire dès la 1ère phrase ?" },
    { id: 4, text: "Vraies photos (pas banque d'image) ?" },
    { id: 5, text: "Apparaissez-vous sur Google Maps ?" },
    { id: 6, text: "Site sécurisé (cadenas https) ?" }
];

export default function AutopsieDigitale() {
    const [answers, setAnswers] = useState(() => {
        const initial = {};
        questions.forEach(q => initial[q.id] = null);
        return initial;
    });

    const handleAnswer = (id, value) => {
        setAnswers(prev => ({ ...prev, [id]: value }));
    };

    // Calculs
    const answeredCount = Object.values(answers).filter(v => v !== null).length;
    const issuesCount = Object.values(answers).filter(v => v === false).length;
    const total = questions.length;
    const isComplete = answeredCount === total;
    const progress = (answeredCount / total) * 100;

    // Résultats
    const getResult = () => {
        if (!isComplete) {
            return {
                label: "EN ATTENTE...",
                title: "Répondez aux questions",
                msg: "Pour obtenir votre audit gratuit.",
                bgClass: "bg-white text-gray-400"
            };
        }
        if (issuesCount === 0) {
            return {
                label: "DIAGNOSTIC FINAL :",
                title: "EXCELLENT",
                msg: "Votre site est une machine de guerre. Continuez !",
                bgClass: "bg-acid text-ink"
            };
        }
        if (issuesCount <= 2) {
            return {
                label: "DIAGNOSTIC FINAL :",
                title: "À SURVEILLER",
                msg: "C'est bien, mais quelques freins ralentissent vos ventes.",
                bgClass: "bg-yellow-300 text-ink"
            };
        }
        return {
            label: "DIAGNOSTIC FINAL :",
            title: "CRITIQUE",
            msg: "Votre site actuel vous fait perdre des clients tous les jours.",
            bgClass: "bg-terracotta text-white"
        };
    };

    const result = getResult();
    const progressColor = issuesCount === 0 ? "bg-acid" : issuesCount <= 2 ? "bg-yellow-400" : "bg-terracotta";

    return (
        <section id="autopsie" className="py-24 border-b-ink bg-paper">
            <div className="container mx-auto px-6 border-x-ink">
                {/* Header */}
                <div className="text-center mb-12 max-w-2xl mx-auto">
                    <span className="text-xs font-bold uppercase bg-ink text-white px-2 py-1 mb-4 inline-block">
                        La Checklist
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl mb-4 text-ink">
                        Votre site est-il vivant ?
                    </h2>
                    <p className="font-mono text-sm text-gray-600">
                        Faites ce test rapide. Si vous cochez plus de 3 cases rouges, votre site vous coûte de l'argent.
                    </p>
                </div>

                {/* Audit Card */}
                <div className="w-full max-w-4xl mx-auto bg-white border-ink shadow-[8px_8px_0px_0px_#1A1A1A] relative overflow-hidden">

                    {/* Card Header */}
                    <div className="bg-ink text-white p-4 flex justify-between items-center border-b border-white/20">
                        <div className="flex items-center gap-3">
                            <i className="fa-solid fa-file-medical-alt text-2xl text-acid"></i>
                            <h3 className="font-serif text-xl md:text-2xl tracking-wide">AUTOPSIE DIGITALE</h3>
                        </div>
                        <span className="font-mono text-xs border border-white/30 px-2 py-1 uppercase tracking-widest hidden sm:block">
                            Ref : AUDIT-2026
                        </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 md:p-10 grid md:grid-cols-2 gap-12">

                        {/* Questions */}
                        <div>
                            <p className="font-mono text-xs text-gray-500 mb-6 uppercase tracking-widest border-b border-gray-200 pb-2">
                                // Cochez les cases correspondantes
                            </p>
                            <div className="space-y-4">
                                {questions.map(q => (
                                    <div key={q.id} className="flex items-center justify-between border-b border-gray-200 pb-3 group hover:bg-white transition-colors p-1">
                                        <span className="font-mono text-sm pr-4 text-ink">{q.id}. {q.text}</span>
                                        <div className="flex gap-2 shrink-0">
                                            <button
                                                onClick={() => handleAnswer(q.id, true)}
                                                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${answers[q.id] === true
                                                    ? "bg-acid text-ink border-ink shadow-[2px_2px_0px_0px_#1A1A1A] -translate-x-px -translate-y-px"
                                                    : answers[q.id] === false
                                                        ? "bg-white text-gray-200 border-gray-200"
                                                        : "bg-white text-gray-300 border-gray-300 hover:bg-gray-100"
                                                    }`}
                                            >
                                                <i className="fa-solid fa-check"></i>
                                            </button>

                                            <button
                                                onClick={() => handleAnswer(q.id, false)}
                                                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${answers[q.id] === false
                                                    ? "bg-terracotta text-white border-ink shadow-[2px_2px_0px_0px_#1A1A1A] -translate-x-px -translate-y-px"
                                                    : answers[q.id] === true
                                                        ? "bg-white text-gray-200 border-gray-200"
                                                        : "bg-white text-gray-300 border-gray-300 hover:bg-gray-100"
                                                    }`}
                                            >
                                                <i className="fa-solid fa-xmark"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Results Panel */}
                        <div className="bg-paper border-ink p-6 flex flex-col justify-between relative min-h-[300px]">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-terracotta via-yellow-400 to-acid"></div>

                            <div>
                                <h4 className="font-bold font-serif text-xl mb-4">Diagnostic en temps réel</h4>

                                {/* Progress Bar */}
                                <div className="w-full h-4 border-ink bg-white mb-6 rounded-full overflow-hidden relative">
                                    <div
                                        className={`h-full transition-all duration-500 ${progressColor}`}
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>

                                {/* Result Box */}
                                <div className={`p-6 border-ink transition-colors duration-300 ${result.bgClass}`}>
                                    <span className="font-mono text-[10px] uppercase font-bold block mb-1">
                                        {result.label}
                                    </span>
                                    <div className="font-serif text-3xl font-bold leading-none mb-2">
                                        {result.title}
                                    </div>
                                    <p className="font-mono text-xs">{result.msg}</p>
                                </div>
                            </div>

                            {/* CTA */}
                            <div className={`mt-8 transition-opacity duration-500 ${isComplete ? 'opacity-100' : 'opacity-20 pointer-events-none grayscale'}`}>
                                <p className="text-sm mb-3 font-bold text-terracotta">
                                    {issuesCount > 0
                                        ? `${issuesCount} anomalies bloquantes détectées.`
                                        : "Envie d'aller encore plus loin ?"}
                                </p>
                                <a
                                    href="#services"
                                    className="block w-full text-center bg-ink text-white py-4 font-bold uppercase text-xs tracking-widest hover:bg-terracotta transition-colors shadow-[2px_2px_0px_0px_#1A1A1A] border-ink"
                                >
                                    → Réparer mon site (Studio)
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
