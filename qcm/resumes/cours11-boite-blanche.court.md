## Critères (du plus faible au plus fort)

| Critère | Il faut que… |
|---|---|
| Énoncés | Chaque ligne soit exécutée |
| Décisions | Chaque décision prenne **V et F** |
| Conditions | Chaque **condition** prenne V et F |
| Décisions/conditions | Décisions **et** conditions soient couvertes |
| Conditions multiples | **Toutes les combinaisons** (2ᴺ ; 3 pour `&&` ou `\|\|` avec court-circuit) |
| Chemins de base | V(G) chemins indépendants |
| Tous les chemins | Souvent impossible |

## Hiérarchie (fig. 5.5)

- Tous les chemins ⇒ chemins de base ⇒ **décisions ⇒ énoncés**.
- Conditions multiples ⇒ décisions/conditions ⇒ décisions **et** conditions.
- ❌ Énoncés ⇏ décisions (cas d'un if sans else). ❌ Conditions ⇏ décisions : pour `a && b`, les cas (V,F) et (F,V) donnent toujours FAUX.

## McCabe

- **V(G) = E − N + 2 = p + 1 = nombre de régions**. Un switch à k cas compte pour k − 1 décisions.
- Donne le **nombre de chemins de base** et une **borne supérieure** du nombre de cas pour 100 % des branches.
- **Chemins de base** : partir d'un chemin typique, puis inverser **une décision à la fois**. Attention aux chemins **infaisables**.

## Limites de la boîte blanche

Elle ne voit pas les **chemins manquants** (non codés), ni un mauvais calcul dans un bon flux de contrôle.

## Autres notions (à reconnaître)

- **Flux de données** : def (affectation), **p-use** (dans un prédicat), **c-use** (dans un calcul).
- **Boucles (Beizer)** : 0, 1, 2, k, n−1, n, n+1 itérations.
- **Mutation** : un mutant est tué si un test échoue. **MS = tués / (total − équivalents)**.

## Exercice d'examen (obj. 19-21)

1. Graphe : blocs séquentiels = 1 nœud ; compter N et E.
2. V(G) avec **2 ou 3 méthodes**, qui doivent concorder.
3. Chemins de base, puis un cas de test par chemin.
4. Tableau **cas | chaque condition | chaque décision** : chaque colonne doit contenir V **et** F.
5. Pour évaluer un jeu de tests : vérifier chaque critère, conclure oui ou non et **nommer ce qui manque**.
