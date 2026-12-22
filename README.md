<p align="center">
  <img src="public/images/logo.png" alt="Logo Petit Pas" width="112" />
</p>

<h1 align="center">Petit Pas</h1>

<p align="center">
  Un accompagnement simple pour le bien-être et le suivi de bébé, en français et en arabe.
</p>

<p align="center">
  <strong>Next.js 15 · React 19 · TypeScript · Tailwind CSS · Prisma · PostgreSQL</strong>
</p>

## Présentation

Petit Pas est une application web progressive (PWA) conçue pour accompagner les parents au quotidien. Elle rassemble des guides pratiques, un profil bébé et un suivi vaccinal, dans une interface disponible en français et en arabe avec prise en charge du sens de lecture RTL.

Les contenus de santé sont informatifs : ils ne remplacent pas l’avis d’un médecin ou d’un professionnel de santé.

## Captures d’écran

<p align="center">
  <img src="docs/screenshots/homepage-fr.png" alt="Page d’accueil de Petit Pas en français" width="49%" />
  <img src="docs/screenshots/homepage-ar.png" alt="Page d’accueil de Petit Pas en arabe avec une mise en page RTL" width="49%" />
</p>

## Fonctionnalités

- Interface bilingue français/arabe, avec mise en page RTL.
- Création de compte, connexion et gestion du profil bébé.
- Guides d’hygiène, d’habillement, d’alimentation, d’allaitement et de sommeil.
- Calendrier vaccinal avec suivi des doses réellement administrées.
- Rendez-vous vaccinal personnalisé avec rappels par e-mail et Web Push, 48 h et 24 h avant l’heure enregistrée.
- Expérience PWA et notifications Web Push sur les navigateurs compatibles.
- Le module de conseils personnalisés est indiqué comme prochainement disponible.

## Technologies

| Domaine | Technologies |
| --- | --- |
| Application | Next.js 15, React 19, TypeScript |
| Interface | Tailwind CSS, Lucide, Framer Motion |
| Internationalisation | next-intl (français, arabe et RTL) |
| Données | PostgreSQL, Prisma |
| Authentification | Sessions sécurisées par cookie HTTP-only (5 jours par défaut, 30 jours avec « Se souvenir de moi ») |
| Notifications | Nodemailer, Web Push |

## Prérequis

- Node.js 20 ou plus récent
- npm
- Une base de données PostgreSQL accessible par l’application

## Installation locale

```bash
git clone <URL_DU_DEPOT>
cd petit-pas
npm ci
```

Créez un fichier `.env` à partir du modèle :

```powershell
Copy-Item .env.example .env
```

Sur macOS ou Linux :

```bash
cp .env.example .env
```

Renseignez au minimum `DATABASE_URL` et `SESSION_SECRET` dans `.env`. Générez un secret de session aléatoire avec :

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Initialisez le schéma de la base de développement, puis démarrez l’application :

```bash
npx prisma db push
npm run dev
```

Ouvrez [http://localhost:3000/fr](http://localhost:3000/fr) pour l’interface française ou [http://localhost:3000/ar](http://localhost:3000/ar) pour l’interface arabe.

## Variables d’environnement

Le fichier `.env.example` contient uniquement des valeurs fictives. Ne publiez jamais `.env` ni de clés réelles.

| Variable | Utilisation |
| --- | --- |
| `DATABASE_URL` | URL PostgreSQL |
| `SESSION_SECRET` | Signature des sessions |
| `APP_URL` | URL canonique de l’application |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Envoi des e-mails |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Notifications Web Push |
| `CRON_SECRET` | Authentification de l’endpoint de rappels |
| `REMINDER_SCHEDULER_ENABLED` | Affiche l’état configuré du planificateur dans l’application |

Les variables SMTP et VAPID sont nécessaires pour activer les canaux correspondants. En production, configurez-les dans les variables d’environnement de l’hébergeur.

## Rappels de rendez-vous vaccinaux

Les rappels automatiques concernent un rendez-vous personnalisé dont la date **et l’heure** ont été enregistrées. Les dates théoriques du calendrier ne déclenchent pas ces notifications. Les rappels utilisent l’heure de Tunisie (`Africa/Tunis`) et sont envoyés 48 h et 24 h avant le rendez-vous, sur les canaux activés par l’utilisateur.

Pour les faire fonctionner en production :

1. Configurez SMTP et/ou VAPID selon les canaux souhaités.
2. Créez un `CRON_SECRET` aléatoire et gardez-le confidentiel.
3. Configurez un planificateur HTTP externe pour appeler chaque minute :

   ```text
   GET https://<votre-domaine>/api/cron/vaccine-reminders
   Authorization: Bearer <CRON_SECRET>
   ```

4. Définissez `REMINDER_SCHEDULER_ENABLED=true` une fois le planificateur actif.

Le planificateur doit prendre en charge les appels chaque minute et les en-têtes HTTP personnalisés. Une tolérance de 15 minutes permet de gérer les retards temporaires du planificateur. Le Web Push nécessite HTTPS et l’autorisation du navigateur; sur iPhone/iPad, le site doit être ajouté à l’écran d’accueil.

## Production

Vérifiez la cible et sauvegardez la base avant toute mise à jour du schéma de production :

```bash
npm run db:push
npm run build
npm run start
```

L’application peut être déployée sur Vercel avec PostgreSQL. Les rappels à l’heure exacte nécessitent un planificateur externe exécuté chaque minute; les Cron Jobs Vercel Hobby ne conviennent pas à cette fréquence.

## Structure du projet

```text
src/
  app/          Pages, routes API et actions serveur
  components/   Composants d’interface
  data/         Guides et calendrier vaccinal
  i18n/         Configuration des langues
  lib/          Accès aux données et logique partagée
prisma/         Schéma de la base de données
public/         Images, icônes PWA et service worker
docs/           Captures d’écran du README
```

## Licence

Aucune licence de réutilisation n’est déclarée dans ce dépôt pour le moment.
