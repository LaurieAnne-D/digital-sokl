import { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

const initialTasks = [
    { id: 'rib', label: "Envoyer RIB par mail", hoursPerYear: 24 },
    { id: 'chase', label: "Relancer impayés", hoursPerYear: 36 },
    { id: 'schedule', label: "Proposer 3 créneaux", hoursPerYear: 52 },
    { id: 'onboard', label: "Explications client", hoursPerYear: 40 },
    { id: 'info', label: "Chercher infos dossier", hoursPerYear: 30 }
];

export default function VampireChart() {
    const [automatedTasks, setAutomatedTasks] = useState({});

    const handleAutomate = (taskId) => {
        setAutomatedTasks(prev => ({ ...prev, [taskId]: true }));
    };

    const handleReset = () => {
        setAutomatedTasks({});
    };

    const hoursSaved = initialTasks
        .filter(t => automatedTasks[t.id])
        .reduce((acc, t) => acc + (t.hoursPerYear - 2), 0);

    const chartData = {
        labels: initialTasks.map(t => t.label),
        datasets: [{
            label: 'Heures perdues / an',
            data: initialTasks.map(t => automatedTasks[t.id] ? 2 : t.hoursPerYear),
            backgroundColor: initialTasks.map(t => automatedTasks[t.id] ? '#CCFF00' : '#E05D3A'),
            borderColor: '#1A1A1A',
            borderWidth: 1,
            barThickness: 20
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
            x: {
                grid: { color: '#333' },
                ticks: { color: '#888', font: { family: 'JetBrains Mono', size: 10 } },
                max: 60
            },
            y: {
                grid: { display: false },
                ticks: {
                    color: '#fff',
                    font: { family: 'JetBrains Mono', size: 10 },
                    crossAlign: 'far'
                }
            }
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1A1A1A',
                titleFont: { family: 'JetBrains Mono' },
                bodyFont: { family: 'JetBrains Mono' }
            }
        }
    };

    return (
        <div className="grid lg:grid-cols-3 gap-6 items-start">
            {/* Task Buttons */}
            <div className="space-y-3">
                {initialTasks.map(task => (
                    <div
                        key={task.id}
                        className="flex justify-between items-center bg-ink/80 p-3 border border-gray-700"
                    >
                        <span className="text-xs font-mono text-gray-300">{task.label}</span>
                        <button
                            onClick={() => handleAutomate(task.id)}
                            disabled={automatedTasks[task.id]}
                            className={`text-xs font-bold px-3 py-1 transition-all ${automatedTasks[task.id]
                                    ? 'bg-acid text-ink cursor-default'
                                    : 'bg-terracotta text-white hover:bg-terracotta/80'
                                }`}
                        >
                            {automatedTasks[task.id] ? (
                                <><i className="fa-solid fa-check mr-1"></i>Fait</>
                            ) : (
                                <>Automatiser ⚡</>
                            )}
                        </button>
                    </div>
                ))}

                <button
                    onClick={handleReset}
                    className="text-xs font-mono text-gray-500 hover:text-white underline mt-4 block w-full text-center"
                >
                    Réinitialiser la simulation
                </button>
            </div>

            {/* Chart */}
            <div className="lg:col-span-2 bg-ink/50 p-6 border border-gray-700">
                <div className="flex justify-between items-end mb-4">
                    <h3 className="font-bold text-white uppercase tracking-wider text-sm">
                        Heures perdues par an
                    </h3>
                    <div className="text-right">
                        <span className="text-xs font-mono text-gray-400">Temps gagné :</span>
                        <div className="text-3xl font-bold text-acid">{hoursSaved}h</div>
                    </div>
                </div>
                <div className="h-64">
                    <Bar data={chartData} options={chartOptions} />
                </div>
            </div>
        </div>
    );
}
