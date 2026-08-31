# Occasions Lubumbashi - Prototype

Prototype d'une application de vente d'occasion (front + API) pour Lubumbashi.

Fonctionnalités:
- Catalogue produits (pages publiques)
- Détail produit + checkout
- Création de commande (stockée dans data/db.json)
- Modèle de paiement mock pour Airtel / Orange / Vodacom (initiation + webhook)

Installation:
1. Installer Node 18+
2. npm install
3. npm run dev
4. Ouvrir http://localhost:3000

Notes d'implémentation:
- Les données sont stockées dans `data/db.json` (prototype). Pour production, migrer vers Postgres/MySQL/SQLite.
- Les endpoints de paiement (`/api/payments/initiate` et `/api/payments/webhook`) sont des mocks. Pour intégrer les opérateurs réels:
  - Airtel Money / Orange Money / Vodacom : obtenir les credentials API auprès de l'opérateur (commercial ou doc technique).
  - Remplacer la logique de `initiate` par un appel HTTP vers l'API opérateur (souvent REST/JSON) et gérer les callbacks (webhooks).
  - Sécuriser les webhooks (HMAC, tokens).
- Ajouter authentification utilisateur (email/OTP), upload d'images (S3 ou équivalent), recherche, filtres, pagination.

Besoin d'aide pour:
- Pousser ce prototype dans un repo GitHub et configurer CI/CD.
- Intégrer un vrai provider mobile money (je peux ajouter le code d'intégration si tu me donnes les docs/credentials).
- Remplacer le stockage JSON par SQLite/Postgres et déployer.

Écris-moi ce que tu veux faire ensuite et je m'en occupe.
