# 🌱 Recycle&Earn - Plateforme de Recyclage en Algérie

![React](https://img.shields.io/badge/React-18.x-blue.svg) ![Vite](https://img.shields.io/badge/Vite-5.x-purple.svg) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC.svg) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.x-black.svg)

**Recycle&Earn** est une solution web innovante conçue pour encourager et démocratiser le recyclage en Algérie. La plateforme permet aux utilisateurs de localiser des bacs intelligents, d'y déposer leurs déchets triés, de cumuler des points, et de les échanger contre des récompenses (Flexy, bons d'achat, réductions).

---

## ✨ Fonctionnalités Principales

- 🌍 **Multilingue (i18n)** : Support complet du **Français**, **Anglais**, et **Arabe**. L'interface s'adapte automatiquement de droite à gauche (RTL) pour la langue arabe.
- 📍 **Carte Interactive des Bacs** : Localisation des points de collecte en temps réel dans les grandes wilayas d'Algérie :
  - **Oran** : Bir el Djir, Gambetta, Hassnaoui, Es-Senia, Arzew, Centre Ville, Lycée Pasteur, Messerghine.
  - **Alger** : Sidi Yahia, Dely Brahim, Alger Centre, Didouche Mourad, Kouba, Mohamadia, El Biar, Rouiba, Rahmania.
  - **Constantine**, **Annaba**, **Tlemcen**.
- 🤝 **Espace Partenaires** : Mise en avant des partenaires institutionnels, télécoms et industriels algériens (Ministère de l'Environnement, Ooredoo, Djezzy, Cevital, Ifri...).
- 🎁 **Système de Récompenses** : Présentation claire du parcours utilisateur (Tri ➔ Dépôt ➔ Scan ➔ Récompenses).
- 📱 **Design Responsive & Animations** : Interface fluide, moderne et adaptative sur tous les écrans, animée grâce à *Framer Motion*.

---

## 🛠️ Technologies Utilisées

- **Framework** : [React](https://reactjs.org/)
- **Outil de Build** : [Vite](https://vitejs.dev/)
- **Stylisation** : [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations** : [Framer Motion](https://www.framer.com/motion/)
- **Icônes** : [Lucide React](https://lucide.dev/)

---

## 📂 Structure du Projet

```text
├── src/
│   ├── components/         # Composants réutilisables de la Landing Page
│   │   ├── About.tsx       # Section Présentation
│   │   ├── Contact.tsx     # Formulaire de contact
│   │   ├── Footer.tsx      # Pied de page
│   │   ├── Hero.tsx        # En-tête / Accueil
│   │   ├── Locations.tsx   # Carte interactive des Wilayas & Quartiers
│   │   ├── Navbar.tsx      # Barre de navigation avec sélecteur de langue
│   │   ├── News.tsx        # Actualités de la plateforme
│   │   ├── Partners.tsx    # Liste des partenaires par catégories
│   │   └── Services.tsx    # Nos prestations (B2B, B2C)
│   ├── context/
│   │   └── LanguageContext.tsx # Gestion de l'état global de la langue (FR, EN, AR)
│   ├── App.tsx             # Composant racine assemblant toutes les sections
│   ├── index.css           # Styles globaux (Tailwind + directives RTL)
│   └── main.tsx            # Point d'entrée de l'application
├── index.html              # Fichier HTML principal
├── tailwind.config.js      # Configuration de Tailwind
├── vite.config.ts          # Configuration de Vite
└── package.json            # Dépendances et scripts
```

---

## 🚀 Installation & Lancement

Suivez ces étapes pour lancer le projet localement sur votre machine :

### 1. Cloner le projet
\`\`\`bash
git clone https://github.com/votre-utilisateur/recycle-and-earn.git
cd recycle-and-earn
\`\`\`

### 2. Installer les dépendances
Assurez-vous d'avoir [Node.js](https://nodejs.org/) installé, puis exécutez :
\`\`\`bash
npm install
\`\`\`

### 3. Lancer le serveur de développement
\`\`\`bash
npm run dev
\`\`\`
L'application sera accessible sur `http://localhost:5173`.

### 4. Compiler pour la production
\`\`\`bash
npm run build
\`\`\`
Les fichiers optimisés seront générés dans le dossier `dist/`.

---

## 💡 Perspectives d'Évolution (Roadmap)

- [ ] Création du tableau de bord utilisateur (User Dashboard) avec suivi des points.
- [ ] Interface d'administration pour la gestion des bacs pleins.
- [ ] API backend pour l'intégration de la carte interactive réelle (Google Maps / OpenStreetMap).
- [ ] Application mobile (React Native) avec scanner de QR Code intégré.

---

## 📜 Licence

Ce projet est créé dans un but de démonstration et d'innovation pour l'écosystème écologique en Algérie. 
Il est distribué sous la licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

---
*Fait avec ❤️ pour une Algérie plus verte et durable.* 🇩🇿♻️# Recycle-Earn-Platform
