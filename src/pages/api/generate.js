import { GoogleGenerativeAI } from "@google/generative-ai";

export const prerender = false;

// Fonction de retry avec Backoff Exponentiel
async function callGeminiWithRetry(model, prompt, retries = 3) {
    let attempt = 0;
    while (attempt < retries) {
        try {
            return await model.generateContent(prompt);
        } catch (error) {
            // Détection erreur 429 (Quota)
            const is429 = error.message.includes('429') || (error.response && error.response.status === 429);

            if (is429) {
                // Erreur fatale (Quota 0) -> Pas la peine de réessayer
                if (error.message.includes("limit: 0")) {
                    throw new Error("Erreur Critique: Aucun quota alloué (limit: 0). Vérifiez la facturation ou changez de modèle.");
                }

                attempt++;
                if (attempt >= retries) throw new Error("Serveur surchargé (429). Veuillez réessayer plus tard.");

                console.warn(`[API Gemini] Tentative ${attempt}/${retries} après erreur 429. Pause...`);

                // Attendre 1s, 2s, 4s...
                const delay = Math.pow(2, attempt) * 1000;
                await new Promise(resolve => setTimeout(resolve, delay));
            } else {
                throw error; // Autre erreur -> on propage direct
            }
        }
    }
}

export const POST = async ({ request }) => {
    try {
        const body = await request.json();
        const businessName = body.name;

        if (!businessName) {
            return new Response(JSON.stringify({ error: "Nom manquant" }), {
                status: 400,
                headers: { "Content-Type": "application/json" }
            });
        }

        const apiKey = import.meta.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error("GEMINI_API_KEY is missing in .env");
            throw new Error("Clé API manquante");
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        // On utilise la version 2.0 Flash Lite qui est disponible pour cette clé
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });

        const prompt = `Génère du contenu pour une entreprise nommée "${businessName}". 
        
        Réponds UNIQUEMENT au format JSON avec cette structure précise :
        {
            "slogan": "Slogan court (max 8 mots)",
            "description": "Description courte (max 20 mots)",
            "servicesTitle": "Titre des services adapté (ex: Menu, Soins, Tarifs, Prestations)",
            "services": [
                { "name": "Nom du service 1", "price": "Prix (ex: 15€)" },
                { "name": "Nom du service 2", "price": "Prix" }
            ]
        }`;

        // Utilisation de la fonction wrapper avec retry
        const result = await callGeminiWithRetry(model, prompt);

        const response = await result.response;
        let text = response.text();

        // Nettoyage du markdown json si présent
        text = text.replace(/```json/g, '').replace(/```/g, '').trim();

        // Validation du JSON
        try {
            JSON.parse(text);
        } catch (e) {
            console.error("AI returned invalid JSON:", text);
            return new Response(JSON.stringify({ error: "Réponse IA invalide" }), {
                status: 500,
                headers: { "Content-Type": "application/json" }
            });
        }

        return new Response(text, {
            status: 200,
            headers: { "Content-Type": "application/json" }
        });
    } catch (error) {
        console.error("API Route Error:", error);

        // Check for 429 specifically (si propagé par le retry)
        if (error.message.includes('429') || error.message.includes('Quota')) {
            return new Response(JSON.stringify({ error: "Quota dépassé (Trop de requêtes). Veuillez patienter." }), {
                status: 429,
                headers: { "Content-Type": "application/json" }
            });
        }

        // Check for API Key issues (400/403)
        if (error.message.includes('400') || error.message.includes('API_KEY_INVALID') || error.message.includes('expired')) {
            return new Response(JSON.stringify({ error: "Clé API expirée ou invalide. Vérifiez vos accès." }), {
                status: 400,
                headers: { "Content-Type": "application/json" }
            });
        }

        return new Response(JSON.stringify({ error: error.message || "Erreur serveur" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
};
