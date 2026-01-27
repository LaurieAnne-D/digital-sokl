// test-models.js
const API_KEY = "AIzaSyDxCiPE3BPxFZfH3VM8FLa-m8RlzQp6I2E";

async function listModels() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            console.error("Erreur API :", data.error.message);
        } else {
            console.log("✅ MODÈLES DISPONIBLES :");
            // On filtre pour ne garder que ceux qui font du "generateContent"
            const chatModels = data.models.filter(m => m.supportedGenerationMethods.includes("generateContent"));
            chatModels.forEach(m => console.log(`- ${m.name}`));
        }
    } catch (error) {
        console.error("Erreur connexion :", error);
    }
}

listModels();
