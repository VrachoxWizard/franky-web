# Franka Miličić — Web stranica

Elegantna multi-page web stranica za pijanisticu i pedagoškinju Franku Miličić. Dizajnirana kao koncertni program s efektom listanja stranica, hero carouselom i kontakt formom.

## Tech stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4**
- **Framer Motion** — page transitions, animacije
- **react-hook-form** + **zod** — validacija kontakt forme
- **Formspree** — slanje emaila (opcionalno)

## Lokalni razvoj

```bash
npm install
npm run dev
```

`npm run dev` automatski ugasi postojeći proces na portu (default **3000**) prije pokretanja servera. Za drugi port: `PORT=3001 npm run dev` (PowerShell: `$env:PORT=3001; npm run dev`).

Otvorite [http://localhost:3000](http://localhost:3000).

## Struktura stranica

| Stranica | Putanja | Opis |
|----------|---------|------|
| Početna | `/` | Hero carousel s pozadinskim slikama |
| O meni | `/o-meni` | Biografija, timeline |
| Usluge | `/usluge` | Cijenik satova, FAQ |
| Kontakt | `/kontakt` | Kontakt forma |

## Ažuriranje sadržaja

Svi tekstovi, cijene i placeholder podaci nalaze se u [`lib/content.ts`](lib/content.ts). Uredite tu datoteku za promjenu Frankinih podataka bez diranja komponenti.

## Kontakt forma (Formspree)

1. Kreirajte besplatan account na [formspree.io](https://formspree.io)
2. Kreirajte novu formu i kopirajte Form ID
3. Kopirajte `.env.example` u `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
4. Postavite `NEXT_PUBLIC_FORMSPREE_ID=your_form_id`

Bez env varijable, forma radi u **preview modu** — validacija i success animacija rade, ali poruka se ne šalje.

## Deploy na Vercel

1. Pushajte repo na GitHub
2. Idite na [vercel.com/new](https://vercel.com/new) i importajte repo
3. Vercel automatski detektira Next.js — kliknite Deploy
4. (Opcionalno) Dodajte `NEXT_PUBLIC_FORMSPREE_ID` u Vercel Environment Variables

## Slike

Hero i about slike nalaze se u `public/images/`. Zamijenite ih Frankinim fotografijama kad budu dostupne — zadržite ista imena datoteka ili ažurirajte putanje u `lib/content.ts`.

## Skripte

```bash
npm run dev      # Oslobodi port + development server
npm run kill-port # Ručno ugasi proces na portu (default 3000)
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```
