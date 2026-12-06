# QCM — LOG240 Cours 11 : Tests boîte blanche

> **Instructions pour l'animateur (Gemini) :**
> Tu es mon animateur de quiz pour préparer l'examen final de LOG240 (Tests et maintenance).
> 1. Pose-moi **une seule question à la fois**, avec ses choix de réponse. **Ne révèle jamais la réponse ni l'explication avant que j'aie répondu.**
> 2. Quand je réponds, dis-moi si c'est correct, donne la bonne réponse et explique **pourquoi** (en t'appuyant sur l'explication fournie, et en expliquant aussi pourquoi les autres choix sont faux).
> 3. Garde le compte de mon score (ex. : « Score : 7/10 »).
> 4. Si je me trompe, note la question et, à la fin, **repose-moi les questions ratées** (dans un ordre différent).
> 5. Mélange l'ordre des questions. À la fin, donne-moi un bilan : score final, notions à retravailler.
> 6. Si je dis « indice », donne un indice sans révéler la réponse.
> 7. **Bonus à la fin :** propose-moi l'exercice pratique de la section « Exercice type examen » et corrige ma réponse étape par étape.

**Objectifs d'examen couverts :** 12 (critères de flux de contrôle), 13 (relations entre critères, fig. 5.5 de Burnstein), 14 (graphe de flux de contrôle), 15 (McCabe), 19 (dessiner le graphe et calculer V(G)), 20 et 21 (concevoir et évaluer des tests pour chaque critère).

---

## Q1 — Critère de suffisance
Un critère de suffisance de tests (*test adequacy criterion*) est essentiellement :

- A) Un document IEEE 829 qui décrit les ressources et le calendrier nécessaires aux tests
- B) Un ratio entre le nombre de cas de tests et le nombre de lignes de code du programme
- C) Un critère d'arrêt : on a assez testé quand tous les éléments structurels visés ont été exercés
- D) Une mesure du nombre de défauts restants, en dessous de laquelle le logiciel peut être livré

**Réponse :** C
**Explication :** Utilité : se concentrer sur des propriétés précises, choisir les données de test, fixer des objectifs **quantitatifs** (couverture en %) et savoir quand **arrêter** de tester.

---

## Q2 — Couverture en %
Un programme contient 4 branches. Le jeu de tests en exerce 2. Quelle est la couverture des branches ?

- A) 50 %
- B) 75 %
- C) 100 %
- D) 25 %

**Réponse :** A
**Explication :** 2 / 4 = 50 %. La couverture s'exprime en pourcentage des éléments du critère.

---

## Q3 — Couverture des énoncés
```
1  lire(a, b)
2  si (a > 5) alors
3      x = 1
   fin si
4  si (b < 0) alors
5      y = 2
   fin si
```
Le jeu de tests contient un seul cas : T1 (a = 6, b = −1). Quelles couvertures atteint-il ?

- A) 100 % des décisions seulement
- B) 100 % des énoncés et 50 % des décisions
- C) 100 % des énoncés et 100 % des décisions
- D) 50 % des énoncés et 50 % des décisions

**Réponse :** B
**Explication :** Tous les énoncés sont exécutés. Par contre, chaque décision n'a pris que la valeur VRAI : on couvre 2 résultats sur 4. Il faut un 2e cas (ex. : a = 0, b = 0) pour couvrir les branches FAUX. **La couverture des énoncés n'implique pas celle des décisions.**

---

## Q4 — Décision vs énoncé
Quelle affirmation est vraie ?

- A) Les deux critères sont indépendants
- B) 100 % des décisions implique 100 % des énoncés
- C) 100 % des énoncés implique 100 % des décisions
- D) 100 % des conditions implique 100 % des énoncés

**Réponse :** B
**Explication :** Si chaque branche de chaque décision est prise, chaque énoncé est exécuté (en supposant tout le code atteignable). L'inverse est faux, par exemple pour un `if` sans `else` (voir Q3).

---

## Q5 — Condition n'implique pas décision
Pour `if (a && b)`, le jeu de tests est : T1 (a = V, b = F), T2 (a = F, b = V), avec des opérateurs standards (pas de court-circuit). Que satisfait-il ?

- A) 100 % des décisions, mais pas 100 % des conditions
- B) 100 % des conditions multiples
- C) 100 % des conditions, mais pas 100 % des décisions
- D) 100 % des conditions et 100 % des décisions

**Réponse :** C
**Explication :** Chaque condition prend VRAI et FAUX, mais la décision vaut FAUX dans les deux cas. C'est l'exemple du cours : le critère « conditions » n'inclut **pas** nécessairement le critère « décisions ». C'est pourquoi le critère **décisions/conditions** existe.

---

## Q6 — Décisions/conditions
Pour `if (x > 0 || y > 0)` (opérateurs standards), quel jeu **minimal** satisfait 100 % des décisions/conditions ?

- A) (x = 1, y = 1) seulement
- B) Il faut 4 cas
- C) (x = 1, y = 0) et (x = 0, y = 1)
- D) (x = 1, y = 1) et (x = 0, y = 0)

**Réponse :** D
**Explication :** Avec (V, V), la décision vaut V. Avec (F, F), elle vaut F. Chaque condition a pris V et F, et la décision a pris V et F, donc 2 cas suffisent. Le jeu (x = 1, y = 0) et (x = 0, y = 1) satisfait les conditions, mais la décision est VRAI dans les deux cas.

---

## Q7 — Conditions multiples
Une décision contient 3 conditions (opérateurs standards). Combien de combinaisons faut-il pour 100 % des conditions multiples ?

- A) 8
- B) 4
- C) 3
- D) 6

**Réponse :** A
**Explication :** Avec N conditions, il y a 2ᴺ combinaisons, donc 2³ = **8**.

---

## Q8 — Conditions multiples avec court-circuit
Pour `if (a > 0 && c == 1)` avec l'opérateur **court-circuit** `&&`, combien de combinaisons faut-il pour 100 % des conditions multiples ?

- A) 8
- B) 2
- C) 4
- D) 3

**Réponse :** D
**Explication :** Les combinaisons sont F− (c n'est pas évaluée), VF et VV. Avec court-circuit, quand `a > 0` est faux, la seconde condition n'est jamais évaluée, donc on passe de 4 à **3** combinaisons. Pour `||`, c'est symétrique : FF, FV, V−.

---

## Q9 — Deux décisions, opérateurs standards
```
if (a > 0 & c == 1) { x = x + 1; }
if (b == 3 | d < 0) { y = 0; }
```
Les deux décisions sont indépendantes et utilisent des opérateurs standards. Quel est le nombre **minimal** de cas pour 100 % des conditions multiples ?

- A) 8
- B) 4
- C) 2
- D) 16

**Réponse :** B
**Explication :** Chaque décision a 4 combinaisons (FF, FV, VF, VV). Comme les décisions sont indépendantes, on combine une combinaison de D1 avec une de D2 dans chaque cas, donc **4** cas suffisent (exemple de Copeland, fig. 10.5). Avec les opérateurs court-circuit, **3** cas suffisent.

---

## Q10 — Graphe de flux de contrôle
Qu'est-ce qu'un graphe de flux de contrôle et à quoi sert-il ?

- A) Un diagramme UML des classes et de leurs relations ; il sert à planifier l'ordre d'intégration
- B) Des nœuds (traitements, décisions) et des arcs (transferts de contrôle) ; il sert à identifier quoi couvrir et à calculer V(G)
- C) Un graphe reliant des causes et des effets par des opérateurs logiques ; il sert à dériver une table de décision en boîte noire
- D) Un graphe des appels entre modules ; il sert à choisir entre intégration descendante et ascendante

**Réponse :** B
**Explication :** Ses primitives sont le **traitement** (bloc séquentiel), la **décision** et la **jonction**. Combiné à V(G), il permet de concevoir des tests basés sur les chemins (chemins de base).

---

## Q11 — Formule de McCabe
Un graphe de flux de contrôle a 10 arcs (E) et 8 nœuds (N). Quelle est sa complexité cyclomatique ?

- A) 20
- B) 4
- C) 18
- D) 2

**Réponse :** B
**Explication :** V(G) = E − N + 2 = 10 − 8 + 2 = **4**.

---

## Q12 — Formule p + 1
Un programme contient 4 décisions **binaires** (if, while). Quelle est sa complexité cyclomatique ?

- A) 8
- B) 5
- C) 4
- D) 16

**Réponse :** B
**Explication :** V(G) = p + 1, où p est le nombre de nœuds de décision binaires. Cette formule ne s'applique que si toutes les décisions ont exactement 2 arcs sortants. (Le nombre de régions fermées + 1 donne aussi V(G) pour un graphe planaire.)

---

## Q13 — Switch
Un programme contient : un `if`, un `while`, un `switch` à 4 cas, puis deux autres `if`. Quelle est sa complexité cyclomatique ?

- A) 8
- B) 9
- C) 5
- D) 6

**Réponse :** A
**Explication :** Un `switch` à 4 cas équivaut à 3 décisions binaires (4 arcs sortants − 1). On a donc p = 1 + 1 + 3 + 1 + 1 = 7, et V(G) = 7 + 1 = **8**. C'est l'exemple `evaluateBuySell` de Copeland, qui a 8 chemins de base.

---

## Q14 — pos_sum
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
Quelle est la complexité cyclomatique de pos_sum ?

- A) 5
- B) 2
- C) 4
- D) 3

**Réponse :** D
**Explication :** Il y a 2 décisions binaires (`while` et `if`), donc V(G) = 2 + 1 = 3. Avec le graphe (bloc 1-3, 4, 5, 6, 7, 8) : N = 6, E = 7, et 7 − 6 + 2 = 3.

---

## Q15 — Utilité de McCabe
Quelle est l'utilité de la complexité cyclomatique de McCabe ?

- A) Elle donne le nombre exact de défauts restants dans le programme analysé
- B) Elle donne le nombre minimal de cas de tests requis pour 100 % des conditions multiples
- C) Le nombre de chemins de base, et une borne supérieure du nombre de tests pour 100 % des branches
- D) Elle donne le nombre total de chemins d'exécution possibles du programme, en comptant chaque itération des boucles

**Réponse :** C
**Explication :** On peut parfois couvrir 100 % des branches avec **moins** de cas que V(G). Par exemple, pos_sum a V(G) = 3, mais un seul cas, a = [1, −45.3], couvre toutes les branches.

---

## Q16 — pos_sum et décisions
Pour pos_sum, le cas a = [1, −45.3], num_of_entries = 2 donne :

- A) 100 % des énoncés, mais seulement 50 % des branches
- B) 50 % des branches, car la boucle n'est exécutée qu'une fois
- C) 100 % des branches avec un seul cas de test
- D) 100 % des chemins, puisque toutes les branches sont couvertes

**Réponse :** C
**Explication :** Le `while` est vrai (i = 1, 2) puis faux (i = 3). Le `if` est vrai (a[1] = 1) puis faux (a[2] = −45.3). Un seul cas couvre donc les 4 résultats, même si V(G) = 3. Cela confirme que V(G) est une **borne supérieure** pour les branches.

---

## Q17 — Chemins de base
Laquelle de ces affirmations sur les chemins de base est **fausse** ?

- A) Ils sont toujours tous faisables avec des données de test
- B) Leur nombre est égal à V(G)
- C) Par combinaison linéaire des chemins de base, on obtient tous les chemins possibles
- D) Chaque chemin de base passe par au moins un arc qu'aucun autre chemin de base n'emprunte

**Réponse :** A
**Explication :** Certains chemins de base peuvent être **infaisables**. Dans l'exemple du programme « triangle », les chemins 2 à 6 étaient infaisables, et il a fallu choisir des chemins de base faisables (pas un triangle, isocèle, équilatéral, scalène).

---

## Q18 — Méthode des chemins de base
Quelle est la démarche de la méthode des chemins de base (Copeland) ?

- A) Prendre un chemin de référence typique, puis inverser tour à tour la sortie de chaque décision
- B) Énumérer tous les chemins possibles du graphe, puis garder seulement ceux qui sont faisables
- C) Choisir des chemins au hasard jusqu'à en avoir V(G), puis vérifier qu'ils sont indépendants
- D) Prendre le chemin le plus long, puis retirer une décision à la fois jusqu'au plus court

**Réponse :** A
**Explication :** On obtient ainsi V(G) chemins indépendants. Quand on ne peut plus suivre le chemin de référence, on se base sur un autre chemin déjà trouvé.

---

## Q19 — Tous les chemins
Un programme contient 3 décisions `if` **non imbriquées** en séquence, sans boucle. Combien de chemins complets y a-t-il ?

- A) 6
- B) 3
- C) 4
- D) 8

**Réponse :** D
**Explication :** Il y a 2ᴺ chemins pour N décisions non imbriquées, donc 2³ = 8. Comparez avec V(G) = 3 + 1 = 4 chemins de base. Avec des boucles, chaque itération est un nouveau chemin, d'où l'explosion (exemple des 3 boucles imbriquées de 1 000 itérations).

---

## Q20 — Hiérarchie des critères (fig. 5.5)
Quelle relation d'inclusion (« A inclut B » signifie que satisfaire A garantit B) est **correcte** ?

- A) Énoncés inclut Décisions, Conditions et Chemins
- B) Conditions inclut Décisions et Énoncés
- C) Décisions inclut Conditions multiples
- D) Conditions multiples inclut Décisions/conditions

**Réponse :** D
**Explication :** Hiérarchie, du plus fort au plus faible : **Tous les chemins** ⊃ **Chemins de base** ⊃ **Décisions (branches)** ⊃ **Énoncés**. De plus, **Conditions multiples** ⊃ **Décisions/conditions** ⊃ {**Décisions**, **Conditions**}. Conditions seul n'inclut pas Décisions (Q5). Plus un critère est fort, plus il demande de cas de tests.

---

## Q21 — Critère le plus exigeant
Quel est le critère de flux de contrôle le plus exigeant ?

- A) Tous les chemins
- B) Énoncés
- C) Chemins de base (McCabe)
- D) Décisions

**Réponse :** A
**Explication :** Ce critère est souvent impossible à atteindre en pratique, à cause des boucles et des chemins infaisables.

---

## Q22 — Limites de la boîte blanche
Quelle est une limite des tests boîte blanche basés sur le flux de contrôle ?

- A) Ils ne détectent pas les chemins manquants (spécifiés mais pas implémentés)
- B) Ils exigent une spécification formelle pour dériver les cas de tests
- C) Ils ne s'appliquent pas au niveau unitaire, seulement aux niveaux système et acceptation
- D) Ils ne permettent pas de mesurer la couverture atteinte par les tests

**Réponse :** A
**Explication :** Exemple du cours : `if (a > 0)` et `if (a == 0)` sont présents, mais `if (a < 0)` est manquant. Aucun critère structurel ne peut le détecter, car le code n'existe pas.

---

## Q23 — Flux de données : p-use / c-use
Dans l'énoncé `while (i <= n)`, les variables i et n sont :

- A) Non utilisées
- B) Utilisées dans un calcul (c-use) seulement
- C) Définies (def)
- D) Utilisées dans un prédicat (p-use)

**Réponse :** D
**Explication :** Dans `sum = sum + number`, sum est définie (def), et sum et number sont des c-use. **def** = assignation ou modification de la valeur ; **p-use** = utilisation dans un prédicat ; **c-use** = utilisation dans un calcul.

---

## Q24 — Critères de flux de données
Un chemin def-use est :

- A) Un chemin de base choisi selon la méthode de Copeland
- B) Le chemin entre la définition d'une variable et une utilisation
- C) Un chemin reliant deux décisions consécutives du graphe de flux de contrôle
- D) Un chemin infaisable à cause de conditions contradictoires

**Réponse :** B
**Explication :** Critères de flux de données : All defs, All p-uses, All c-uses/some p-uses, All p-uses/some c-uses, All uses, All def-use paths.

---

## Q25 — Tests de boucles (Beizer)
Pour une boucle de 0 à n itérations, lequel de ces cas **n'est pas** suggéré par Beizer ?

- A) 0 itération (on saute la boucle)
- B) n − 1 et n itérations
- C) Toutes les valeurs de 0 à n
- D) 2 itérations

**Réponse :** C
**Explication :** Beizer suggère : 0, 1 et 2 itérations, k itérations (k < n), n−1 itérations, puis n et n+1 si possible. Si le minimum n'est pas 0, on essaie aussi une itération de moins que le minimum.

---

## Q26 — Tests de mutation : hypothèses
Quelles sont les deux hypothèses des tests de mutation ?

- A) Les programmeurs font surtout des erreurs complexes, et ces défauts sont indépendants entre eux
- B) Tous les mutants sont équivalents au programme, et un bon jeu de tests les laisse tous vivants
- C) Le code est généré automatiquement, et des tests aléatoires suffisent à tuer tous les mutants non équivalents
- D) Programmeur compétent (code presque correct) et effet de couplage (détecter le simple détecte le complexe)

**Réponse :** D
**Explication :** On crée des **mutants** (une petite modification à la fois : constante, opérateur arithmétique, relationnel ou logique, retrait d'un énoncé...) et on exécute les tests existants sur chacun.

---

## Q27 — Mutant tué / équivalent
Un mutant remplace `if a[i] > 0` par `if a[i] >= 0` dans pos_sum. Aucun test ne peut le distinguer du programme original. Ce mutant est :

- A) Équivalent : ajouter 0 à la somme ne change rien
- B) Tué, puisqu'il diffère syntaxiquement du programme original
- C) Vivant, et il faut ajouter un test avec a[i] = 0 pour le tuer
- D) Un défaut du programme original, qu'il faut corriger

**Réponse :** A
**Explication :** Un mutant est **tué** si au moins un test échoue (ex. : `i = i + 2`). S'il n'est pas tué, soit il est **équivalent** (aucun test ne peut le tuer), soit il faut **ajouter des cas de test**.

---

## Q28 — Score de mutation
On génère 20 mutants. 12 sont tués, et 4 sont jugés équivalents. Quel est le score de mutation MS ?

- A) 80 %
- B) 60 %
- C) 75 %
- D) 100 %

**Réponse :** C
**Explication :** MS = tués / (total − équivalents) = 12 / (20 − 4) = 12 / 16 = **75 %**.

---

## Q29 — Portée de la boîte blanche
Les tests boîte blanche sont surtout utiles pour :

- A) Les tests d'acceptation, pour démontrer la conformité au client
- B) Le système complet, pour vérifier toutes ses fonctionnalités
- C) De petits morceaux de logiciel (unités, intégration), à partir du code
- D) Les composants COTS achetés à un fournisseur et livrés sans le code source

**Réponse :** C
**Explication :** Le but est de vérifier que les éléments de logique et de données fonctionnent correctement. Il y a deux catégories : flux de contrôle et flux de données.

---

## Q30 — V(G) d'un code imbriqué
```
1  lire(x, y)
2  si x > 0 alors
3      si y > 0 alors z = x + y
4      sinon z = x
       fin si
5  sinon z = 0
   fin si
6  afficher(z)
```
Quelle est la valeur de V(G), et combien de cas de tests faut-il au minimum pour 100 % des décisions ?

- A) V(G) = 2 ; 2 cas
- B) V(G) = 3 ; 3 cas
- C) V(G) = 3 ; 2 cas
- D) V(G) = 4 ; 4 cas

**Réponse :** B
**Explication :** Il y a 2 décisions binaires, donc V(G) = 3. Comme les décisions sont **imbriquées**, il faut 3 cas pour couvrir les 4 résultats : (x > 0, y > 0), (x > 0, y ≤ 0) et (x ≤ 0). La décision interne n'est atteinte que si x > 0.

---

# Exercice type examen (objectifs 19, 20, 21)

> **Gemini :** propose cet exercice après le QCM. Laisse-moi répondre à chaque partie, puis corrige avec le solutionnaire.

```
1  lire(age, membre, montant)
2  rabais = 0
3  si (age >= 65 ET membre) alors
4      rabais = 20
5  sinon si (montant > 100) alors
6      rabais = 10
   fin si
7  afficher(rabais)
```
(Opérateurs standards, sans court-circuit, sauf indication contraire.)

**Demandé :**
- a) Dessiner le graphe de flux de contrôle et calculer V(G) avec deux méthodes.
- b) Donner les chemins de base et un cas de test pour chacun.
- c) Concevoir un jeu minimal pour 100 % des décisions/conditions.
- d) Concevoir un jeu minimal pour 100 % des conditions multiples (opérateurs standards, puis court-circuit).
- e) Le jeu {T1 : age = 70, membre = V, montant = 50} satisfait-il 100 % des énoncés ? Et 100 % des décisions ?

### Solutionnaire (pour Gemini)

**a)** Nœuds : [1-2] → 3 (décision D1) ; 3 → 4 (V) ; 3 → 5 (F, décision D2) ; 5 → 6 (V) ; 5 → 7 (F) ; 4 → 7 ; 6 → 7.
- N = 6 (1-2, 3, 4, 5, 6, 7), E = 7, donc V(G) = 7 − 6 + 2 = **3**.
- p = 2 décisions binaires, donc V(G) = 2 + 1 = **3**.
- On compte aussi 3 régions (2 fermées + la région extérieure).

**b) Chemins de base**
- C1 (référence) : 1-2-3-5-6-7. Test : age = 30, membre = F, montant = 150 → rabais = 10.
- C2 (inverse D1) : 1-2-3-4-7. Test : age = 70, membre = V, montant = 50 → rabais = 20.
- C3 (inverse D2) : 1-2-3-5-7. Test : age = 30, membre = F, montant = 50 → rabais = 0.

**c) Décisions/conditions (3 cas minimum)**

| Cas | age ≥ 65 | membre | D1 | montant > 100 | D2 | Sortie |
|---|---|---|---|---|---|---|
| T1 (70, V, 50) | V | V | V | — | — | 20 |
| T2 (30, F, 150) | F | F | F | V | V | 10 |
| T3 (70, F, 50) | V | F | F | F | F | 0 |

Chaque condition prend V et F, D1 prend V et F, D2 prend V et F. Il faut au moins 3 cas, car D2 a besoin de deux cas où D1 est FAUX, en plus d'un cas où D1 est VRAI.

**d) Conditions multiples**
- Opérateurs standards : D1 a 4 combinaisons (VV, VF, FV, FF) et D2 en a 2 (V, F), mais D2 n'est atteinte que si D1 est faux. Minimum **4 cas** : VV ; VF + D2 = V ; FV + D2 = F ; FF + (D2 = V ou F).
- Court-circuit : D1 a 3 combinaisons (F−, VF, VV). Minimum **3 cas** : VV ; VF + D2 = V ; F− + D2 = F.

**e)** T1 exécute 1, 2, 3, 4 et 7, mais pas 5 ni 6, donc **pas** 100 % des énoncés. Il ne couvre que D1 = VRAI, donc **pas** 100 % des décisions.
