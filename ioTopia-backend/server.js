require('dotenv').config();
console.log("JWT_SECRET:", process.env.JWT_SECRET);
console.log("EMAIL_USER:", process.env.EMAIL_USER);
require('dotenv').config(); // Charge les variables d'environnement

// ✅ Forcer un DNS fiable (Google) pour éviter les erreurs ETIMEOUT avec MongoDB Atlas
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8']); // DNS public Google

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Log de vérification .env
console.log("🌐 MONGO_URI =", process.env.MONGO_URI);
console.log("🔐 JWT_SECRET =", process.env.JWT_SECRET);

// ✅ Connexion unique à MongoDB
mongoose.connect(process.env.MONGO_URI, {
})
    .then(() => console.log("✅ Connexion MongoDB réussie"))
    .catch((err) => console.error("❌ Erreur MongoDB:", err));

// ✅ Logs utiles pour debug MongoDB
mongoose.connection.on('connected', () => {
    console.log('🟢 Mongoose est connecté à la base de données');
});
mongoose.connection.on('error', (err) => {
    console.error('🔴 Mongoose erreur de connexion :', err);
});


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));



app.use((req, res, next) => {
    console.log(`📥 Requête reçue : "${req.method} ${req.url}"`);
    console.log("🔍 Headers :", req.headers);
    next();
});

// 📦 Import des routes
const authRoutes = require('./routes/authentification');
const userRoutes = require('./routes/user');
const coursRoutes = require('./routes/cours');
const sectionRoutes = require('./routes/section');
const niveauRoutes = require('./routes/niveau');
const quizRoutes = require('./routes/quiz');
const reponseRoutes = require('./routes/reponse');
const sessionRoutes = require('./routes/session');
const heroRoutes = require('./routes/hero');
const statistiquesRoutes = require('./routes/admin/statistiques');
const adminRoutes = require('./routes/admin/admin');

// 🚪 Utilisation des routes
app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/cours', coursRoutes);
app.use('/sections', sectionRoutes);
app.use('/niveaux', niveauRoutes);
app.use('/quiz', quizRoutes);
app.use('/reponses', reponseRoutes);
app.use('/session', sessionRoutes);
app.use('/heroes', heroRoutes);
app.use('/admin/statistiques', statistiquesRoutes);
app.use('/admin', adminRoutes);

// ❌ Route non trouvée
app.use((req, res) => {
    res.status(404).json({ message: "Route non trouvée !" });
});

// 🚀 Démarrage du serveur
const server = app.listen(PORT, () => {
    const assignedPort = server.address().port;
    console.log(`🚀 Serveur lancé sur http://localhost:${assignedPort}`);
});

// 🛠️ Gestion globale des erreurs du serveur
server.on('error', (err) => {
    console.error("💥 Erreur serveur :", err);
});
