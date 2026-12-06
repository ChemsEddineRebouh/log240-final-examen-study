# Résumé — Cours 09 : Tests boîte noire

> **À l'examen :** obj. 7 (classes d'équivalence vs valeurs frontalières) et **obj. 18 (exercice de conception, beaucoup de points)**.

## 1. Principes de base

- Le logiciel est vu comme une **boîte opaque** : seulement les entrées et les sorties, sans regarder la structure interne.
- Les cas de tests sont conçus à partir de la **spécification**, sans égard au code, même s'il est disponible.
- La **rigueur de la spécification** détermine la facilité à catégoriser les entrées et à prévoir les sorties (les **oracles**).
- **Tests intuitifs (ad hoc)** : rapides à générer, mais **peu susceptibles d'être efficaces**. Exemple : pour un entier de 1 à 100, choisir 55, 24 et 6 ne teste ni les frontières ni les valeurs invalides.
- **Techniques du cours** : partitionnement en classes d'équivalence, analyse des valeurs limites, catégorie-partition, tables de décision, graphes de cause-effet, fonctions logiques, tests de COTS.

## 2. Partitionnement en classes d'équivalence ⭐

- On sépare le domaine d'**entrée** (et aussi de **sortie**) en classes. Toutes les valeurs d'une classe sont considérées comme **sollicitant le logiciel de la même manière**.
- **Avantages** : on évite le test exhaustif (impossible), on guide le choix vers des tests efficaces et on couvre un large domaine avec peu de tests.
- Il faut définir des classes **valides ET invalides** (données erronées ou inattendues).
- Le choix est **heuristique** : deux testeurs peuvent obtenir des classes différentes.
- Une spécification ambiguë, contradictoire, incorrecte ou incomplète rend les classes difficiles à établir : il faut **consulter l'auteur de la spécification**.

### Directives

| Type d'entrée | Classes valides | Classes invalides | Exemple |
|---|---|---|---|
| **Plage de valeurs** (min..max) | 1 (dans la plage) | **2** (< min, > max) | 1.0 ≤ v ≤ 500.0 |
| **Série finie** de valeurs | 1 | **2** (sous et au-dessus de l'intervalle) | 1, 2, 3 ou 4 propriétaires |
| **Ensemble** de valeurs permises | 1 (tous les éléments) | **1** (hors de l'ensemble) | {rouge, bleu, vert, jaune} |
| **Condition « doit être »** | 1 (la condition est respectée) | **1** (elle ne l'est pas) | Nom qui commence par une lettre |

- **Piège du booléen** : une variable booléenne n'est une condition « doit être » **que si FAUX est invalide**. Si FAUX est valide, c'est un **ensemble** {VRAI, FAUX} sans classe invalide.
- **Intuition du testeur** : si un élément d'une classe semble traité différemment, on **subdivise** la classe.
- **Conditions combinées** (ex. : « x réel ET positif ») : on définit des classes **pour chaque condition**. EC1 x réel (V), EC2 x non réel (I), EC3 x ≥ 0 (V), EC4 x < 0 (I).

### Conception des cas de tests

1. Donner un **identifiant unique** à chaque classe (EC1, EC2...).
2. **Classes valides** : chaque cas couvre le **maximum de classes valides pas encore couvertes**, pour minimiser le nombre de cas.
3. **Classes invalides** : **un cas de test par classe invalide**, pour qu'une classe invalide n'en **masque** pas une autre.

### Couverture faible vs forte (classes valides)

- **WECT (faible)** : chaque classe de chaque variable apparaît au moins une fois. Nombre de cas = **max(|A|, |B|, |C|)**.
- **SECT (forte)** : produit cartésien de toutes les classes. Nombre de cas = **|A| × |B| × |C|**.
- Exemple : 3, 4 et 2 classes donnent WECT = 4 et SECT = 24.
- **NextDate** (MOIS : 30 j, 31 j, février ; JOUR : 1–28, 29, 30, 31 ; ANNÉE : 1900, bissextile, non bissextile) : WECT = 4, SECT = 3 × 4 × 3 = 36. Pour tester le 28 février, on sépare JOUR en [1–27] et [28], ce qui donne 45 cas. On peut aussi ajouter décembre (M4).

## 3. Analyse des valeurs limites ⭐

- **Motivation** : beaucoup d'erreurs de programmation surviennent **à la frontière entre deux classes** (ex. : `<` au lieu de `<=`). C'est une technique plus simple que les classes d'équivalence, et **complémentaire**.

### Conception I : uniquement les limites

| Type | Valeurs à tester | Exemple |
|---|---|---|
| Plage | Valides aux deux extrémités + invalides juste en dehors | −1.0 ≤ x ≤ 1.0 : **−1.001, −1.0, 1.0, 1.001** |
| Nombre de valeurs | Min, max, min − 1, max + 1 | 1 à 4 : **0, 1, 4, 5** |
| Ensemble ordonné (table, liste) | Autour du premier et du dernier élément | — |

**Acronymes :** **BLB** (juste sous la borne inférieure), **LB** (borne inférieure), **UB** (borne supérieure), **AUB** (juste au-dessus de la borne supérieure).

**Exemple étiquette** (3 à 15 caractères alphanumériques, les deux premiers sont des lettres) :
- alphanumérique : EC1 (V), EC2 (I)
- longueur : EC3 (3 ≤ L ≤ 15, V), EC4 (L < 3, I), EC5 (L > 15, I)
- deux premières lettres : EC6 (V), EC7 (I)
- Cas : `ab1` (EC1, EC3 LB, EC6) · `abcdef123456789` (EC3 UB) · `abc*` (EC2) · `ab` (EC4 BLB) · `abcdefg123456789` (EC5 AUB) · `a123` (EC7) · `abcdef123` (cas typique).

### Conception II : limites et valeurs nominales (n variables)

- Valeurs : **min, min+, nom, max−, max**. Une seule variable prend une valeur extrême, les autres restent **nominales**.
- **Analyse des valeurs limites** : **4n + 1** cas (9 cas pour 2 variables).
- **Test de robustesse** : on ajoute **min−** et **max+**, des valeurs invalides juste en dehors.
- **Test des pires cas (WCT)** : produit cartésien de {min, min+, nom, max−, max}, soit **5ⁿ** cas. On l'utilise quand les variables ont beaucoup d'interactions et qu'une défaillance coûte cher.
- **WCT robuste (RWCT)** : pires cas + valeurs hors bornes.
- Ces techniques fonctionnent bien pour des variables qui représentent des **quantités physiques bornées**, mais ne tiennent pas compte de la nature de la fonction.

## 4. Classes d'équivalence vs valeurs frontalières (obj. 7)

| Classes d'équivalence | Valeurs frontalières |
|---|---|
| **Une valeur représentative quelconque** par classe | Des valeurs **sur et juste autour des bornes** |
| Réduit le nombre de tests (on évite le test exhaustif) | Cible les erreurs fréquentes aux limites (`<` vs `<=`, ±1) |
| On définit les classes en premier | On l'applique **sur** les classes déjà définies |

## 5. Graphes de cause-effet

- Technique **graphique** qui aide à dériver des **tables de décision**. Elle facilite l'échange avec les experts du domaine.
- **Causes** (conditions d'entrée) et **effets** (sorties, changements d'état) sont **booléens**.
- Les liens se combinent avec ET (^), OU (∨) et NON (~), et on peut utiliser des nœuds intermédiaires.
- **Contraintes** : **E** = exactement un ; **I** = au moins un ; **O** = au plus un ; **R** = A requiert B (A ⇒ B) ; **M** = A masque B (A ⇒ non B).
- Le graphe sert d'**oracle** et permet de détecter de mauvais états. Les contraintes le rendent plus restrictif qu'une table de décision classique.
- Exemple de table de décision (assurance) : nombre de plaintes × âge → augmentation de prime, avertissement, annulation.

## 6. Fonctions logiques

- **Prédicat** : expression booléenne. **Clause** : prédicat sans opérateur logique (ex. : `a < b`).
- **Notation** : AB = ET, A + B = OU, ~A = NON.
- **Lois** : associativité ; distributivité ; **De Morgan** : ~(A+B) = ~A~B et ~(AB) = ~A + ~B ; absorption : A + AB = A, A(A+B) = A, A + ~AB = A + B.
- **Modèle de fautes** : **ENF** (toute l'expression est niée), **CNF** (une clause est niée), **TOF** (un terme est omis), **ORF** (un ET devient un OU, ou l'inverse), **COF** (une clause est omise), **CIF** (une clause est insérée), **CRF** (une clause est remplacée par une autre).
- **Masquage** : dans AB, si B = faux, la valeur de A n'a aucun effet. Pour tester une clause, il faut qu'elle **affecte** le prédicat (idée de la couverture des clauses actives).

## 7. Composants COTS

- Composants achetés « sur étagère », habituellement fournis en **boîte noire**. Il faut les tester avant de les intégrer.
- **Petit COTS** avec une spécification des entrées/sorties : classes d'équivalence et valeurs frontalières.
- **Gros COTS** : **profils d'utilisation** et **tests statistiques**.
- Il faut aussi tester le **code d'adaptation** (*glue code*) et **planifier** ces activités (ressources, temps, argent).

## 8. Méthode pour l'exercice d'examen (obj. 18)

1. **a)** Pour chaque paramètre, identifier le type de directive (plage, série, ensemble, « doit être ») et lister les classes valides et invalides avec un identifiant (EC1...).
2. **b)** Indiquer les paramètres où la notion de **frontière** est pertinente : les plages et séries ordonnées, pas les ensembles non ordonnés ni les conditions « doit être ».
3. **c)** Pour chacun, lister BLB, LB, UB et AUB, plus les frontières **internes** si une plage est subdivisée (ex. : 11/12, 64/65).
4. **d)** Faire un tableau : **ID | classes couvertes | frontières couvertes | entrées | sortie attendue**. Maximiser les classes valides par cas, et faire **un cas par classe invalide**.
5. **e)** Faire un tableau de **traçabilité** : chaque classe et chaque frontière, avec le ou les cas qui la couvrent.
