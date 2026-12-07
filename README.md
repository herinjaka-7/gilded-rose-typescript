# Gilded Rose — TypeScript

Kata de refactoring **Gilded Rose** implémentée en TypeScript.

## Règles métier implémentées

- Chaque jour, `sellIn` diminue de 1 (sauf Sulfuras) et `quality` évolue selon les règles ci-dessous.
- **Objet normal** : `quality` -1 par jour, **-2 par jour** une fois `sellIn < 0`, jamais sous 0.
- **Aged Brie** : +1 par jour, +2 par jour après péremption, plafond 50.
- **Sulfuras** : qualité 80 et `sellIn` jamais modifiés.
- **Backstage passes** : +1, +2 s'il reste 10 jours ou moins, +3 s'il reste 5 jours ou moins, qualité **0** après le concert (`sellIn < 0`).
- **Conjured** *(nouveau)* : dégrade **deux fois plus vite** qu'un objet normal (-2 par jour, -4 après péremption), plancher 0. Concerne tout item dont le nom commence par `Conjured`.

## Implémentation

Fichier `app/gilded-rose.ts` :

- `Item` — classe **inchangée** (contrainte de la kata).
- `GildedRose.updateQuality()` — dispatch par nom d'item vers une méthode dédiée :
  - `updateNormalItem` / `updateAgedBrie` / `updateBackstagePasses` / `updateConjuredItem`
  - `Sulfuras` est ignoré (légendaire, jamais modifié).
- Helpers partagés : `increaseQuality` (plafond 50) et `decreaseQuality` (plancher 0),
  seuls endroits où les bornes de `quality` sont définies.

## Tests

```sh
npx tsc --noEmit   # vérification TypeScript (0 erreur)
npx jest           # 20 tests + 2 snapshots
```

| Fichier | Rôle |
|---|---|
| `test/jest/gilded-rose.spec.ts` | Tests de **caractérisation** du comportement initial (protègent chaque refactoring) |
| `test/jest/conjured.spec.ts` | Comportement **Conjured** (nouvelle fonctionnalité) |
| `test/jest/approvals.spec.ts` | **Golden master** 30 jours (snapshot d'approbation) |
| `test/golden-master-text-test.ts` | Fixture TextTest / golden master |

Couverture : 100 % des lignes de `app/gilded-rose.ts`.

Lancer la fixture golden master :

```sh
npx ts-node test/golden-master-text-test.ts 10
```

## Historique des commits

| # | Commit | Contenu |
|---|--------|---------|
| 1 | `chore: import original TypeScript implementation` | Code original + fix `tsconfig` (`skipLibCheck`) |
| 2 | `test: add characterization tests` | Protection du comportement initial + snapshot golden master |
| 3 | `refactor: improve variable and method names` | Constantes de noms, variables explicites |
| 4 | `refactor: simplify quality update logic` | Gardes (`continue`, `else if`), conditions aplaties |
| 5 | `refactor: extract item update methods` | Une méthode par type d'item |
| 6 | `refactor: remove duplicated quality rules` | Helpers `increaseQuality` / `decreaseQuality` |
| 7 | `feat: add conjured item support` | Règle Conjured + snapshot golden master mis à jour |
| 8 | `test: cover conjured item behavior` | Tests dédiés Conjured |
| 9 | `docs: document implementation and tests` | Cette documentation |

## Prérequis

```sh
npm install
```

> Les frameworks Mocha et Vitest du template d'origine sont conservés intacts ;
> le runner utilisé pour ce travail est **Jest**.
