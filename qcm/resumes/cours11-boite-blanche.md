# Résumé — Cours 11 : Tests boîte blanche

> **À l'examen :** obj. 12 (critères de flux de contrôle), 13 (hiérarchie, fig. 5.5), 14 (graphe de flux de contrôle), 15 (McCabe), et **19, 20, 21 (exercices, beaucoup de points)**.

## 1. Utilisation de l'approche

- **But** : vérifier que tous les éléments de **logique** et de **données** fonctionnent correctement.
- **Information requise** : la **conception détaillée** et le code.
- **Portée** : des morceaux de logiciel relativement **petits** (unité, intégration).
- **Deux catégories** : basés sur le **flux de contrôle** et basés sur le **flux de données**.
- **Motivation** : avec 3 boucles imbriquées de 1 000 itérations, on a 10⁹ exécutions. On ne peut pas tout tester, il faut des **critères**.

## 2. Critères de suffisance (test adequacy criteria)

- Un critère de suffisance est un **critère d'arrêt** : le programme est suffisamment testé quand tous les éléments structurels du critère ont été exercés.
- **Utilité** : se concentrer sur des propriétés précises, choisir les données de test, fixer des objectifs **quantitatifs** et savoir quand **arrêter**.
- La couverture s'exprime en **%**. Exemple : 2 branches exercées sur 4 donnent 50 %.

| Critère | Exigence |
|---|---|
| *Ad lib.* | Aucun critère |
| **Énoncés** (*statement*) | 100 % des énoncés exécutés au moins une fois |
| **Décisions / branches** | Chaque décision (if, switch, while) prend **chacun de ses résultats** au moins une fois |
| **Chemins de base** | 100 % des chemins de base (V(G) chemins) |
| **Conditions** | Chaque **condition** de chaque prédicat prend **V et F** au moins une fois |
| **Décisions/conditions** | 100 % des décisions **ET** 100 % des conditions |
| **Conditions multiples** | **Toutes les combinaisons** de conditions de chaque prédicat (2ᴺ) |
| Tous les chemins avec contraintes sur les boucles | — |
| **Tous les chemins** | Le plus exigeant, souvent impossible |

## 3. Graphe de flux de contrôle (obj. 14)

- **Primitives** : **traitement** (bloc d'instructions séquentielles = un nœud), **décision** (nœud avec plusieurs arcs sortants) et **jonction** (point où les flux se rejoignent).
- On représente le code en **nœuds** et en **arcs** (transferts de contrôle).
- **Utilité** : voir les éléments à couvrir (énoncés, branches, chemins), **calculer V(G)** et identifier les **chemins de base**.
- **Règles de l'art** : regrouper les énoncés séquentiels en un seul nœud ; une décision est un nœud à 2 arcs sortants (plus pour un switch) ; un `while` est un nœud de décision avec un arc de retour depuis la fin du corps ; un seul nœud d'entrée et un seul nœud de sortie.

**Exemple pos_sum (Burnstein, fig. 5.2) :**
```
1. pos_sum(a, num_of_entries, sum)
2.   sum = 0
3.   int i = 1
4.   while (i <= num_of_entries)
5.     if a[i] > 0
6.       sum = sum + a[i]
       endif
7.     i = i + 1
     end while
8. end pos_sum
```
- Nœuds : [1-3], 4, 5, 6, 7, 8, donc N = 6.
- Arcs : 1-3→4, 4→5, 4→8, 5→6, 5→7, 6→7, 7→4, donc E = 7.
- **V(G) = 7 − 6 + 2 = 3** (on retrouve 2 décisions + 1).
- Un seul cas, a = [1, −45.3] avec num_of_entries = 2, donne **100 % des branches** : while V/F et if V/F.

## 4. Critères en détail (obj. 12) ⭐

**Énoncés :**
```
if (a > 0) { x = x + 1; }
if (b == 3) { y = 0; }
```
- **Énoncés** : 1 cas suffit (a = 1, b = 3).
- **Décisions** : 2 cas (a = 1, b = 3) et (a = 0, b = 0).
- La couverture des énoncés **ne garantit pas** celle des décisions : la branche FAUX d'un `if` sans `else` ne contient aucun énoncé.

**Conditions :** chaque condition atomique prend V et F. Exemple : `if (age < 65 and married)`, il faut age < 65 V et F, married V et F.

**Conditions n'implique PAS décisions :** pour `if (a && b)`, les cas (V,F) et (F,V) couvrent toutes les conditions, mais la décision vaut **toujours FAUX**. D'où le critère **décisions/conditions**.

**Décisions/conditions :** pour `if (x > 0 || y > 0)`, les cas (V,V) et (F,F) suffisent : chaque condition et la décision prennent V et F.

**Conditions multiples :** N conditions donnent **2ᴺ combinaisons** (2 → 4, 3 → 8).

| Opérateurs | `a && b` | `a \|\| b` |
|---|---|---|
| Standards | FF, FV, VF, VV (4) | FF, FV, VF, VV (4) |
| **Court-circuit** | **F−, VF, VV (3)** | **FF, FV, V− (3)** |

- Avec plusieurs décisions **indépendantes**, on **combine** les combinaisons dans les mêmes cas. Exemple : 2 décisions à 2 conditions chacune → **4 cas** avec opérateurs standards, **3 cas** avec court-circuit.
- Avec des décisions **imbriquées** ou en `sinon si`, la décision interne n'est atteinte que dans certains cas, ce qui demande souvent **plus** de cas.

## 5. Complexité cyclomatique de McCabe (obj. 15) ⭐

- **V(G) = E − N + 2** (E = arcs, N = nœuds).
- **V(G) = p + 1** si toutes les décisions sont **binaires** (p = nombre de nœuds de décision).
- **V(G) = nombre de régions** du graphe planaire (régions fermées + la région extérieure).
- Un **switch à k cas** compte pour **k − 1** décisions binaires. Exemple de `evaluateBuySell` : if + while + switch à 4 cas + if + if, donc p = 1 + 1 + 3 + 1 + 1 = 7 et V(G) = **8**.
- **Utilité** :
  - Donne le **nombre de chemins de base** (indépendants).
  - Donne une **borne supérieure** du nombre de cas requis pour **100 % des branches** (on peut souvent faire avec moins, comme pos_sum : V(G) = 3, mais 1 cas suffit).
  - Combinée au graphe, elle permet de concevoir les tests de **chemins de base**.
  - C'est aussi une mesure de complexité (testabilité, maintenabilité).

## 6. Chemins

- **Chemin** : séquence de nœuds, en général de l'entrée à la sortie (ex. : 1-2-3-4-8). Il peut repasser par un segment.
- **Tous les chemins** : le critère le plus exigeant. On a **2ᴺ** chemins pour N décisions non imbriquées, et **chaque itération de boucle** crée un nouveau chemin. Certains chemins sont **infaisables**.
- **Chemins de base (*basis path testing* / *structured testing*)** :
  - Leur nombre est exactement **V(G)** : c'est le nombre **minimal** de chemins indépendants.
  - Toute autre trajectoire est une **combinaison linéaire** des chemins de base.
  - Chaque chemin de base passe par **au moins un arc** qu'aucun autre n'emprunte.
- **Méthode (Copeland)** :
  1. Choisir un **chemin de référence** typique (pas exceptionnel).
  2. Inverser la sortie de la **1re décision** seulement, en suivant le chemin de référence pour le reste.
  3. Faire de même pour la 2e, la 3e décision, etc.
  4. Quand on ne peut plus suivre le chemin de référence, on part d'un autre chemin déjà trouvé.
- **Chemins infaisables** (exemple du triangle) : certains chemins de base ne peuvent être exécutés avec aucune donnée. On choisit alors un autre ensemble de **chemins de base faisables** (pas un triangle, isocèle, équilatéral, scalène), ou on **restructure** le code.

## 7. Hiérarchie des critères (Burnstein, fig. 5.5 ; obj. 13) ⭐

« A ⇒ B » signifie que satisfaire A garantit B.

- **Tous les chemins** ⇒ **chemins de base** ⇒ **décisions (branches)** ⇒ **énoncés**.
- **Conditions multiples** ⇒ **décisions/conditions** ⇒ **décisions** et **conditions**.
- **Conditions ⇏ décisions** (exemple `a && b`). **Énoncés ⇏ décisions** (if sans else).
- Flux de données : **tous les chemins** ⇒ **all def-use paths** ⇒ **all uses** ⇒ all c-uses/some p-uses et all p-uses/some c-uses ⇒ all defs et all p-uses ; et **all p-uses ⇒ branches**.
- **Plus un critère est fort, plus il demande de cas de tests.**

## 8. Limites des tests de flux de contrôle

- Ils ne trouvent **pas** les **chemins manquants** (spécifiés mais pas implémentés). Exemple : `if (a > 0)` et `if (a == 0)` existent, mais `if (a < 0)` manque.
- Le flux de contrôle peut être bon même si l'**algorithme est faux** (`a = a + 1` au lieu de `a = a - 1`).
- Le code peut marcher pour la plupart des valeurs, mais pas toutes (`return a / b` avec b = 0).
- C'est le « **kit de base** » des techniques de test, à compléter avec la boîte noire.

## 9. Tests basés sur le flux de données

- **def** : la variable reçoit une valeur (affectation ou modification).
- **use** : la valeur est lue sans être modifiée. **p-use** : utilisée dans un **prédicat** (ex. : `while (i <= n)`). **c-use** : utilisée dans un **calcul** (ex. : `sum = sum + number`, où sum est def et sum et number sont c-use).
- **Chemin def-use** : chemin entre la définition d'une variable et une de ses utilisations.
- **Critères** : All defs, All p-uses, All c-uses/some p-uses, All p-uses/some c-uses, All uses, All def-use paths.
- Exemple : n = 0 et n = 5 avec number = {1..5} couvrent toutes les paires def-use du programme de somme.

## 10. Tests de boucles (Beizer)

Pour une boucle de 0 à n itérations, on teste : **0**, **1**, **2**, **k** (k < n), **n − 1**, **n** et **n + 1** itérations (si possible). Si le minimum n'est pas 0, on essaie aussi **une de moins que le minimum**.

## 11. Tests de mutation

- **Hypothèses** : (1) un **programmeur compétent** écrit du code **presque correct** ; (2) l'**effet de couplage** : des tests capables de détecter des défauts simples détectent aussi les défauts complexes.
- **Intrants** : le code, un jeu de tests existant et les résultats de ces tests.
- **Mutants** : on fait **une modification à la fois** : remplacer une constante, un opérateur arithmétique ou relationnel (`+`, `<`...), un opérateur logique ; modifier une affectation ; retirer un énoncé.
- **Tué** : au moins un test échoue sur le mutant.
- **Non tué** : soit le mutant est **équivalent** (aucun test ne peut le tuer ; ex. : `a[i] >= 0` au lieu de `> 0` dans pos_sum, car ajouter 0 ne change rien), soit il faut **ajouter des tests**.
- **Score** : **MS = mutants tués / (total − équivalents)**. Exemple : 12 / (20 − 4) = 75 %.
- Outil Java : µJava.

## 12. Méthode pour les exercices d'examen (obj. 19-21)

1. **Graphe** : numéroter les énoncés, regrouper les blocs séquentiels, dessiner les décisions et les jonctions, puis compter N et E.
2. **V(G)** avec **2 ou 3 méthodes** : E − N + 2, p + 1, régions. Les résultats doivent être **identiques**.
3. **Chemins de base** : chemin de référence, puis inversion d'une décision à la fois. Il doit y avoir **V(G)** chemins. Vérifier qu'ils sont **faisables**.
4. **Décisions/conditions** : tableau **cas | chaque condition | chaque décision | sortie**. Chaque colonne doit contenir V **et** F. Minimiser le nombre de cas.
5. **Conditions multiples** : énumérer les 2ᴺ combinaisons de chaque décision (moins avec court-circuit), puis les **combiner** dans le moins de cas possible, en tenant compte des décisions atteignables.
6. **Évaluer un jeu de tests existant** : pour chaque critère (énoncés, décisions, conditions, décisions/conditions, chemins de base, conditions multiples), cocher ce qui est couvert et conclure **oui ou non**, en nommant l'élément qui manque.
