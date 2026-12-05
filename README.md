# Les Passeurs d'Avenir

Site de l'association Les Passeurs d'Avenir, refait en Next.js (App Router), à partir de la refonte MakerWeek.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Hero, mission, proposition, 4 aides (défilement horizontal), gouvernance, témoignages, contact |
| `/la-mission` | Constat, mission, convictions, public accompagné |
| `/nos-mentors` | Rôle du mentor, témoignage, candidature |
| `/nos-jeunes` | Critères, étapes, candidature |
| `/nous-soutenir` | Module de don, façons de s'engager |
| `/contact` | Coordonnées et formulaire |
| `/mentions-legales` | Mentions légales et confidentialité |

## Charte

- Couleurs : marine `#0B2342`, lime `#A9CC34`, crème `#F4F5EF`, encre `#0E1E38`
- Typographies : Newsreader (titres) et Archivo (texte), auto-hébergées via Fontsource
- Styles : `app/globals.css`
- Animations au défilement : `components/ScrollFx.tsx` (désactivées si l'utilisateur a réduit les animations)

## À brancher avant la mise en ligne

- **Formulaires** (`components/DemoForm.tsx`) : en démonstration, rien n'est envoyé. Brancher un service d'envoi (Formspree, Resend via une route API…).
- **Dons** (`components/DonationWidget.tsx`) : brancher HelloAsso ou Stripe. La réduction d'impôt de 66 % ne s'applique que si l'association délivre des reçus fiscaux.
- **Photo du hero** : remplacer `public/img/hero.jpg` par la photo de la diplômée.
- **Gouvernance** : deux membres restent « à compléter » sur la page d'accueil.
- **Mentions légales** : numéro RNA, directeur de la publication, hébergeur.
- **Réseaux sociaux** : liens Instagram et Facebook à renseigner (page Contact).
