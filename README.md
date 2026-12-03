# Comptoir de prêt

Environnement TypeScript de l'atelier **Comprendre et exploiter correctement l'IA** (chapitres 03 et 04).

Le contrat métier est écrit dans `features/*.feature`. Le calcul vit dans `src/domaine/penalite.ts`.

## Prérequis

- Node 24 (testé avec Node 24.22.3)
- npm

## Commandes

```bash
npm install
npm run check       # tests, BDD, types, lint, format
npm run test        # Vitest
npm run bdd         # scénarios Gherkin
gitleaks detect     # secrets dans l'historique Git
gitleaks detect --no-git  # secrets dans l'arbre de travail
```

## Structure

| Chemin                        | Rôle                                |
| ----------------------------- | ----------------------------------- |
| `features/`                   | Contrat Gherkin, lecture seule      |
| `step_definitions/`           | Traduction Gherkin → appels de code |
| `src/domaine/`                | Règles métier pures                 |
| `src/db.ts`, `src/schema.sql` | SQLite fourni                       |
| `src/config.ts`               | Configuration, aucun secret en dur  |
| `AGENTS.md`                   | Consignes données aux agents        |

`TS1/` et `IA/` appartiennent à d'autres cours et sont hors périmètre.
