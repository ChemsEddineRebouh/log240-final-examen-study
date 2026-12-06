## L'essentiel

- **Erreur** = action **humaine** → **Défaut** = imperfection **dans le code** (statique) → **Défaillance** = panne **observable** à l'exécution. Un défaut ne cause pas toujours une défaillance.
- **Tester** = révéler des défaillances. **Déboguer** = localiser, corriger, retester. Le testeur **ne débogue pas**.
- **Cas de test** = entrées + conditions d'exécution + **sorties attendues**. **Oracle** = ce qui prédit le résultat attendu.
- **Stub** = remplace un module **appelé**. **Driver** = remplace un module **appelant**.
- **Vérification** (bien construire : revues, test système) vs **validation** (bon produit : test d'acceptation).
- **Dijkstra** : le test montre la **présence** de bugs, jamais leur absence. Le test exhaustif est impossible, d'où les classes d'équivalence.

## Modèle en V augmenté

| Phase | Tests planifiés et conçus |
|---|---|
| Besoins | Acceptation |
| Spécification | Système |
| Conception | Intégration |
| Conception détaillée | Unitaire |

À **chaque phase** : revues et inspections, et préparation des tests. On **planifie tôt** et on **exécute tard**.

## Objectif du testeur

**Révéler des défauts** (avec un minimum de tests bien choisis) et ainsi **évaluer la qualité**.

## Principes : pièges vrai/faux

- ✅ Un **bon** test a une forte chance de révéler un défaut **non détecté**.
- ✅ Plus on a trouvé de défauts dans un module, **plus il risque d'en rester**.
- ✅ Il faut des tests pour les entrées **valides et invalides**, et une sortie attendue **spécifiée d'avance**.
- ✅ Les tests sont faits par un **groupe indépendant**, sont **planifiés**, **répétables** et intégrés au cycle de vie.
- ❌ « Le programmeur est le mieux placé pour tester son code. »
- ❌ « Un test réussi est un test qui passe. »

## Boîte noire vs boîte blanche

| Boîte noire | Boîte blanche |
|---|---|
| Base : **spécification** | Base : **code** |
| Tous les niveaux | Surtout unitaire et intégration |
| Trouve les fonctions **manquantes** | Trouve le code **inattendu**, les défauts de logique |
| On ne sait pas jusqu'où on a testé | Couverture **mesurable** |
