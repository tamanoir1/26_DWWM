# AGENTS.md — comptoir de prêts

Service de prêt municipal (vélos et matériel). Node 24, TypeScript strict,
SQLite via `node:sqlite` (built-in : ne pas ajouter de dépendance SQLite).

Le contrat métier est dans `features/*.feature` : c'est la seule source des
montants. Ne les recopie nulle part, ne les invente jamais. Si un chiffre
manque, demande-le.

## Commandes

- `npm install` : dépendances de l'atelier.
- `npm test` : tests Vitest (`npx vitest run`).
- `npm run bdd` : scénarios Gherkin (Cucumber + tsx).
- `npm run types` : `tsc --noEmit`.
- `npm run lint` : ESLint, zéro warning.
- `npm run fmt` : Prettier `--check`.
- `npm run check` : la porte unique (tests, BDD, types, lint, format).
- `gitleaks detect` : secrets dans l'historique Git.
- `gitleaks detect --no-git` : secrets dans l'arbre de travail.

## Conventions

- TypeScript strict. Jamais de `any` : typer, ou `unknown` puis affiner.
- `src/domaine/` est pur : ni SQLite, ni HTTP, ni horloge système.
- `node:sqlite` n'est importé que dans `src/db.ts`.
- Les montants du contrat sont en euros dans ce dépôt d'atelier. Les seules
  occurrences autorisées sont les constantes nommées de
  `src/domaine/penalite.ts`.
- Un test porte dans son nom la règle et le cas :
  `f1 · 12 jours ouvrés → pénalité plafonnée`.
- Les tests vérifient une valeur métier (`penalite`, `joursOuvresEntre`),
  jamais un simple booléen `ok`.
- Tout chiffre attendu vient de `features/*.feature`. Il n'est jamais déduit
  ni inventé.

## Arborescence

- `src/domaine/` : règles métier pures (pénalités, dates), sans I/O.
- `src/**/*.test.ts` : tests, à côté du code testé.
- `src/db.ts`, `src/schema.sql` : SQLite fourni ; ne pas réécrire.
- `src/config.ts` : configuration ; aucun secret en dur.
- `features/` : scénarios Given/When/Then, source des montants. Lecture seule.
- `step_definitions/` : traduction Gherkin → appels de code.
- `TS1/`, `IA/` : autres cours, hors périmètre de cette tâche.

## Interdits

- N'ajoute aucune dépendance (`package.json` et lockfile intouchés).
- Ne touche aucun fichier hors de la tâche demandée.
- N'écris aucun montant, taux ou plafond hors constante nommée.
- Ne modifie ni ne désactive un test existant pour le faire passer.
- Ne modifie aucun `.feature`. Un scénario te semble faux ? Dis-le.
- Ne commite aucun secret ni donnée personnelle ; ne lis pas `.env` ni `data/`.
- Ne commite ni ne pousse sans demande explicite.

## Fini, c'est quand

1. `npm run check` est vert (la sortie est collée dans la réponse).
2. `gitleaks detect` et `gitleaks detect --no-git` ne trouvent rien.
3. `git status --short` ne liste que les fichiers de la tâche.
4. Tu as vu un test rouge avant de le rendre vert.
5. Tu dis explicitement ce que tu n'as pas pu vérifier.
