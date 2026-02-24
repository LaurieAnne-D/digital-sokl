import { useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const symptoms = [
    { id: 1, text: "Le téléphone sonne pendant que je travaille", weight: 20 },
    { id: 2, text: "Je fais mes factures le soir / weekend", weight: 20 },
    { id: 3, text: "J'oublie de relancer les impayés", weight: 15 },
    { id: 4, text: "Je répète 10 fois la même chose par jour", weight: 15 },
    { id: 5, text: "Je perds du temps à chercher des infos client", weight: 10 },
    { id: 6, text: "J'ai peur de la technologie", weight: 10 },
    { id: 7, text: "Mes clients me posent des lapins", weight: 10 }
];

export default function DiagnosticChart() {
    const [checkedSymptoms, setCheckedSymptoms] = useState({});

    const mentalLoad = Object.entries(checkedSymptoms)
        .filter(([_, checked]) => checked)
        .reduce((acc, [id]) => {
            const symptom = symptoms.find(s => s.id === parseInt(id));
            return acc + (symptom?.weight || 0);
        }, 0);

    const cappedLoad = Math.min(mentalLoad, 100);

    const handleCheck = (id) => {
        setCheckedSymptoms(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const getResultText = () => {
        if (cappedLoad < 30) return { text: "Votre charge est gérable... pour l'instant.", color: "text-acid" };
        if (cappedLoad < 70) return { text: "Attention, surchauffe en approche ! 🔥", color: "text-terracotta" };
        return { text: "ALERTE ROUGE : Mode Pieuvre Activé 🐙", color: "text-red-500" };
    };

    const result = getResultText();

    const chartData = {
        labels: ['Charge Mentale', 'Espace Stratégique'],
        datasets: [{
            data: [cappedLoad, 100 - cappedLoad],
            backgroundColor: ['#E05D3A', '#CCFF00'],
            borderWidth: 2,
            borderColor: '#1A1A1A'
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    font: { family: 'JetBrains Mono', size: 10 },
                    color: '#1A1A1A',
                    boxWidth: 12
                }
            },
            tooltip: { enabled: false }
        }
    };

    return (
        <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Checklist */}
            <div className="bg-white p-6 border-ink">
                <h3 className="font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                    <i className="fa-solid fa-list-check text-terracotta"></i>
                    Le Diagnostic du Quotidien
                </h3>
                <p className="text-xs font-mono text-gray-500 mb-4">Cochez ce qui vous arrive régulièrement :</p>

                <div className="space-y-2">
                    {symptoms.map(symptom => (
                        <label
                            key={symptom.id}
                            className="flex items-center gap-3 p-3 border-ink cursor-pointer hover:bg-paper transition-colors group"
                        >
                            <input
                                type="checkbox"
                                checked={checkedSymptoms[symptom.id] || false}
                                onChange={() => handleCheck(symptom.id)}
                                className="w-4 h-4 accent-terracotta"
                            />
                            <span className="text-xs font-mono group-hover:text-terracotta transition-colors">
                                {symptom.text}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Chart */}
            <div className="bg-paper p-6 border-ink">
                <div className="h-64 mb-4">
                    <Doughnut data={chartData} options={chartOptions} />
                </div>
                <div className="text-center border-t-ink pt-4">
                    <p className={`font-bold uppercase tracking-wider text-sm ${result.color}`}>
                        {result.text}
                    </p>
                    <p className="text-xs font-mono text-gray-500 mt-2">
                        Visualisez l'espace que prend l'opérationnel sur votre stratégie.
                    </p>
                </div>
            </div>
        </div>
    );
}
