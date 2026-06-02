# Numéone — Site web

> Site vitrine de l'agence Numéone, construit avec Nuxt 3 et Tailwind CSS. Présentation des services, offres, réalisations et formulaire de contact avec envoi d'email via Mailtrap.

## 🌟 Aperçu rapide
- Front : Nuxt 3 + Tailwind CSS, pages marketing (accueil, services, offres, solutions, blog, contact).
- API serveur : un seul endpoint Nuxt (`POST /api/contact`) — validation, reCAPTCHA optionnel, envoi via Mailtrap.
- Style : sections hero/valeurs/services/pricing/FAQ, UI raffinée (CTA, cards, accordion, hover).

## 🏗 Infrastructure de production

```
Internet (numeone.com)
        │
        ▼
  Cloudflare (CDN + DNS)
        │ :443 HTTPS
        ▼
  NM-FW01 — Fortinet (10.12.110.100)
  Firewall / NAT
        │ :443
        ▼
  NM-RP01 — 10.12.40.11
  Nginx Reverse Proxy
  SSL termination, server_name numeone.com
        │ :80 HTTP (réseau interne)
        ▼
  NM-DOCK01 — 10.12.40.12
  ┌─────────────────────────────────┐
  │  numeone-nginx (nginx:alpine)   │
  │  Web server — port 80           │
  │        │                        │
  │        ▼ :3000 (interne)        │
  │  numeone-app (Nuxt 3 SSR)       │
  │  Node.js — port 3000            │
  └─────────────────────────────────┘
        │ :5432 (réseau interne)
        ▼
  NM-DB01 — 10.12.40.13
  PostgreSQL 17 — numeone_db
```

### Machines

| Hostname | Rôle | IP |
|---|---|---|
| NM-FW01 | Fortinet Firewall | 10.12.90.1 |
| NM-RP01 | Nginx Reverse Proxy | 10.12.10.101 |
| NM-DOCK01 | Docker Engine (app) | 10.12.10.100 |
| NM-DB01 | PostgreSQL 17 | 10.12.40.110 |

### Conteneurs Docker (NM-DOCK01)

| Conteneur | Image | Port exposé |
|---|---|---|
| numeone-nginx | nginx:alpine | 80 (host) |
| numeone-app | numeone-app (custom) | 3000 (interne) |

## 🚀 Démarrer en local

```bash
npm install
cp .env.example .env   # renseigner les variables (voir section Variables d'environnement)
npm run dev            # http://localhost:3000
```

## 🐳 Déploiement (NM-DOCK01)

```bash
cd ~/Numeone
docker compose up --build -d        # build + démarrage
docker compose up -d --remove-orphans  # nettoyage des conteneurs orphelins
docker ps                           # vérifier que les conteneurs tournent
curl http://localhost               # tester la réponse locale
```

## 🔑 Variables d'environnement

À placer dans un fichier `.env` à la racine (jamais commité) :

```env
# Base de données (NM-DB01)
DATABASE_URL=postgresql://numeone_app:<password>@10.12.40.13:5432/numeone_db

# Mailtrap — envoi d'email du formulaire de contact
MAILTRAP_API_TOKEN=your_mailtrap_api_token
CONTACT_FROM_EMAIL=noreply@yourdomain.com
CONTACT_FROM_NAME=Numeone Website
CONTACT_TO_EMAIL=contact@yourdomain.com

# Google reCAPTCHA v2 (optionnel — omettre pour désactiver la vérification)
CONTACT_RECAPTCHA_SECRET=your_recaptcha_secret_key

# Environnement
NODE_ENV=production
```

## 📡 API — Formulaire de contact

**`POST /api/contact`**

Corps de la requête :
```json
{
  "name": "requis",
  "email": "requis",
  "message": "requis",
  "phone": "optionnel",
  "budget": "optionnel",
  "subject": "optionnel",
  "recaptchaToken": "requis si CONTACT_RECAPTCHA_SECRET est défini"
}
```

## 🧭 Pages

| Route | Description |
|---|---|
| `/` | Accueil — Hero, Valeurs, Services, Pricing, FAQ, Newsletter |
| `/service` | Détail des services avec timeline de processus animée |
| `/solutions` | Solutions, études de cas et vision de l'agence |
| `/offer` | Formules tarifaires et configurateur de pack sur mesure |
| `/blog` | À propos — histoire et équipe de l'agence |
| `/contact` | Formulaire de contact |
| `/realisation` | Portfolio (en construction) |
| `/cgu` | Conditions générales d'utilisation |
| `/cgv` | Conditions générales de vente |
| `/mentions-legales` | Mentions légales |
| `/politique-confidentialite` | Politique de confidentialité |

## 🛠 Stack

- **Framework** : Nuxt 3 (SSR), TypeScript
- **Style** : Tailwind CSS 3.4, tailwindcss-animate
- **UI** : Radix Vue, Lucide
- **Email** : Mailtrap API (server-side)
- **Base de données** : PostgreSQL 17 (NM-DB01)
- **Déploiement** : Docker (Node 20 Alpine) + Nginx

## 📂 Structure utile

```
pages/              — pages Nuxt (routage automatique)
components/
  sections/         — blocs pleine largeur (Header, Footer, Hero, Services, Pricing…)
  ui/               — primitives réutilisables (Button, Card, Input, Accordion…)
  *.vue             — composants fonctionnels (Contact, Offer, Solutions…)
server/api/         — endpoints serveur Nuxt (contact.post.ts)
lib/utils.ts        — helper cn() (clsx + tailwind-merge)
nginx/default.conf  — config Nginx du conteneur web server
assets/css/         — Tailwind global, CSS services, icônes SVG, images
public/             — assets statiques servis directement
```

## 🔧 Scripts

| Commande | Description |
|---|---|
| `npm run dev` | Dev server Nuxt avec HMR |
| `npm run build` | Build de production (`.output/`) |
| `npm run preview` | Prévisualisation du build prod |
| `npm run generate` | Génération statique complète |

## ✅ Checklist déploiement

- [x] Conteneurs Docker démarrés sur NM-DOCK01.
- [x] `DATABASE_URL` pointant vers NM-DB01 (10.12.40.13).
- [ ] NM-RP01 configuré (`proxy_pass` vers 10.12.40.12:80).
- [ ] `.env` renseigné (`MAILTRAP_API_TOKEN`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`).
- [ ] `CONTACT_RECAPTCHA_SECRET` défini si reCAPTCHA activé côté front.
- [ ] Formulaire de contact testé end-to-end.
- [ ] Schéma base de données créé sur NM-DB01.

## 🤝 Contribution / support

Issues et PR bienvenues. Pour toute question ou amélioration de design/UX, ouvrez un ticket ou pinguez-moi.
