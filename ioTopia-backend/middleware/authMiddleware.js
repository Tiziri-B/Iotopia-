const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = (req, res, next) => {
    // Log to check if token is being processed correctly
    console.log("Vérification du token en cours...");

    // Extraction du token de l'entête Authorization
    const token = req.header("Authorization");
    console.log("Token reçu :", token);

    if (!token) {
        console.log("Aucun token reçu !");
        return res.status(401).json({ message: "Accès refusé : Aucun token fourni." });
    }

    try {
        // Nettoyer le token (supprimer le préfixe 'Bearer ')
        const cleanToken = token.replace("Bearer ", "").trim();
        console.log("Token nettoyé :", cleanToken);

        // Vérification du token avec JWT
        const decoded = jwt.verify(cleanToken, process.env.JWT_SECRET);
        console.log("Contenu du token décodé :", decoded);

        if (!decoded.userId) {
            console.log("`userId` manquant dans le token décodé !");
            return res.status(403).json({ message: "Token invalide : `userId` manquant." });
        }

        // Injection de l'ID de l'utilisateur dans la requête
        req.user = { id: decoded.userId };
        console.log("req.user après injection :", req.user);

        // Continuer vers le prochain middleware ou route
        next();
    } catch (error) {
        console.error("Erreur de token :", error);
        return res.status(403).json({ message: "Token invalide ou expiré." });
    }
};
