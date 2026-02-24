import { useState } from 'react';

const systems = [
    {
        id: 'calendar',
        title: 'Le Calendrier 24/7',
        subtitle: 'Calendly / Planity',
        icon: 'fa-regular fa-calendar-check',
        description: 'Fini le ping-pong de SMS : "T\'es dispo mardi ?" "Non." "Et mercredi ?" "Pas le matin."',
        benefits: [
            'Le client choisit son créneau seul.',
            'Il paie un acompte (fini les lapins 🐰).',
            'Rappel automatique par SMS la veille.'
        ],
        gain: { label: 'Gain', value: '~3h par semaine' },
        visual: (
            <div className="bg-white border-ink p-4">
                <div className="text-center font-bold uppercase text-xs tracking-wider mb-4 border-b-ink pb-2">
                    Choix du Rendez-vous
                </div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-paper p-2 text-center text-xs font-mono border-ink">Lun 12</div>
                    <div className="bg-ink text-acid p-2 text-center text-xs font-mono font-bold">Mar 13</div>
                    <div className="bg-paper p-2 text-center text-xs font-mono border-ink">Mer 14</div>
                </div>
                <div className="space-y-2">
                    <div className="border-ink p-2 text-xs font-mono flex justify-between">
                        <span>09:00</span><span className="text-gray-400">Dispo</span>
                    </div>
                    <div className="border-2 border-acid bg-acid/10 p-2 text-xs font-mono flex justify-between font-bold">
                        <span>10:30</span><span className="text-acid">Sélectionné</span>
                    </div>
                    <div className="border-ink p-2 text-xs font-mono flex justify-between">
                        <span>14:00</span><span className="text-gray-400">Dispo</span>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 'email',
        title: "L'Email Type",
        subtitle: 'Templates & Raccourcis',
        icon: 'fa-solid fa-envelope-open-text',
        description: 'Vous réécrivez 10 fois par semaine le même mail pour expliquer comment venir à votre atelier ou demander un acompte ? Arrêtez.',
        benefits: [
            'Créez un modèle dans vos "Signatures".',
            'Utilisez des raccourcis clavier.',
            'Tapez "rib" → votre IBAN s\'affiche.'
        ],
        gain: { label: 'Astuce', value: '2 min au lieu de 10' },
        visual: (
            <div className="bg-white border-ink p-4">
                <div className="text-xs font-mono text-gray-400 mb-2">Nouveau Message</div>
                <div className="border-b-ink pb-2 mb-2 font-bold text-sm">
                    Sujet: Bienvenue chez [Votre Nom] !
                </div>
                <div className="text-xs font-mono bg-paper p-4 border-ink space-y-2">
                    <p>Bonjour [Prénom],</p>
                    <p>Ravi de démarrer ce projet avec vous.</p>
                    <p>Voici les prochaines étapes :</p>
                    <p>1. Valider le devis<br />2. Verser l'acompte<br />3. Réserver la date.</p>
                    <p>Bien à vous,<br />[Moi]</p>
                </div>
            </div>
        )
    },
    {
        id: 'qr',
        title: 'Le QR Code Avis',
        subtitle: 'La Pêche aux Étoiles',
        icon: 'fa-solid fa-star',
        description: 'C\'est gênant de demander "Mettez-moi 5 étoiles" en face à face. Un QR sur le comptoir, le client scanne en attendant.',
        benefits: [
            'Imprimez un petit QR Code.',
            'Mettez-le dans un joli cadre.',
            'Le client scanne pendant qu\'il attend.'
        ],
        gain: { label: 'Phrase magique', value: '"Un petit scan ici m\'aide énormément !"' },
        visual: (
            <div className="bg-white border-ink p-6 text-center">
                <div className="font-bold uppercase tracking-wider mb-4">Vous avez aimé ?</div>
                <div className="w-32 h-32 bg-ink mx-auto mb-4 flex items-center justify-center">
                    <i className="fa-solid fa-qrcode text-acid text-5xl"></i>
                </div>
                <p className="text-xs font-mono text-gray-500">
                    Scannez pour nous donner votre avis ! ⭐⭐⭐⭐⭐
                </p>
            </div>
        )
    }
];

export default function SystemsTabs() {
    const [activeTab, setActiveTab] = useState('calendar');
    const activeSystem = systems.find(s => s.id === activeTab);

    return (
        <div>
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
                {systems.map((system, index) => (
                    <button
                        key={system.id}
                        onClick={() => setActiveTab(system.id)}
                        className={`px-6 py-3 font-bold text-xs uppercase tracking-wider transition-all ${activeTab === system.id
                                ? 'bg-ink text-acid border-ink'
                                : 'bg-white text-ink border-ink hover:bg-paper'
                            }`}
                    >
                        {index + 1}. {system.title}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="bg-white border-ink p-8">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    {/* Info */}
                    <div>
                        <div className="w-14 h-14 bg-ink flex items-center justify-center mb-6">
                            <i className={`${activeSystem.icon} text-acid text-2xl`}></i>
                        </div>
                        <h3 className="font-serif text-2xl mb-1">{activeSystem.title}</h3>
                        <p className="text-xs font-mono text-terracotta uppercase tracking-wider mb-4">
                            {activeSystem.subtitle}
                        </p>
                        <p className="text-sm text-gray-600 font-mono mb-6">
                            {activeSystem.description}
                        </p>

                        <ul className="space-y-3 mb-6">
                            {activeSystem.benefits.map((benefit, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <i className="fa-solid fa-check text-acid mt-0.5"></i>
                                    <span className="text-xs font-mono">{benefit}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="border-l-4 border-terracotta pl-4 bg-paper p-4">
                            <span className="text-xs font-bold text-terracotta uppercase">
                                {activeSystem.gain.label} :
                            </span>
                            <span className="text-xs font-mono text-gray-600 ml-2">
                                {activeSystem.gain.value}
                            </span>
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="bg-paper p-4 border-ink">
                        {activeSystem.visual}
                    </div>
                </div>
            </div>
        </div>
    );
}
