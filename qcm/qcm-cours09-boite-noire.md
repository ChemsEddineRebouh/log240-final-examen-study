# QCM — LOG240 Cours 09 : Tests boîte noire

> **Instructions pour l'animateur (Gemini) :**
> Tu es mon animateur de quiz pour préparer l'examen final de LOG240 (Tests et maintenance).
> 1. Pose-moi **une seule question à la fois**, avec ses choix de réponse. **Ne révèle jamais la réponse ni l'explication avant que j'aie répondu.**
> 2. Quand je réponds, dis-moi si c'est correct, donne la bonne réponse et explique **pourquoi** (en t'appuyant sur l'explication fournie, et en expliquant aussi pourquoi les autres choix sont faux).
> 3. Garde le compte de mon score (ex. : « Score : 7/10 »).
> 4. Si je me trompe, note la question et, à la fin, **repose-moi les questions ratées** (dans un ordre différent).
> 5. Mélange l'ordre des questions. À la fin, donne-moi un bilan : score final, notions à retravailler.
> 6. Si je dis « indice », donne un indice sans révéler la réponse.
> 7. **Bonus à la fin :** propose-moi l'exercice pratique de la section « Exercice type examen » et corrige ma réponse étape par étape.

**Objectifs d'examen couverts :** 7 (classes d'équivalence vs valeurs frontalières), 18 (conception de cas de tests boîte noire).

---

## Q1 — Principe de base
En test boîte noire, les cas de tests sont conçus :

- A) À partir du graphe de flux de contrôle tiré de la conception détaillée
- B) À partir de la spécification, sans égard au code, même s'il est disponible
- C) À partir du code source s'il est disponible, sinon à partir de la spécification
- D) Au hasard, en générant des entrées aléatoires dans le domaine de chaque variable

**Réponse :** B
**Explication :** On considère le logiciel du point de vue entrées/sorties, sans considérer sa structure interne. Le niveau de rigueur de la spécification influence directement la facilité à créer les classes et les oracles.

---

## Q2 — Tests intuitifs
Un module accepte un entier entre 1 et 100. Le testeur choisit intuitivement 55, 24 et 6. Quel est le principal inconvénient de cette approche ad hoc ?

- A) Elle a peu de chances de révéler des défauts : ni les frontières (1, 100) ni des valeurs invalides ne sont testées
- B) Elle génère trop de cas de test et coûte trop cher à exécuter pour un module aussi simple
- C) Elle teste plusieurs fois la même classe d'équivalence valide, ce qui rend le deuxième et le troisième cas parfaitement inutiles
- D) Elle nécessite d'avoir le code source pour savoir quelles valeurs choisir de façon intuitive

**Réponse :** A
**Explication :** Principal avantage des tests ad hoc : génération rapide. Principal inconvénient : faible probabilité de révéler des défauts. Ici, 55, 24 et 6 appartiennent tous à la même classe valide.

---

## Q3 — Classes d'équivalence : principe
Toutes les valeurs d'une même classe d'équivalence sont considérées comme :

- A) Sollicitant le logiciel de la même manière
- B) Des valeurs à tester toutes, une par une
- C) Des valeurs frontières à tester individuellement
- D) Invalides, car elles sont toutes rejetées par le logiciel

**Réponse :** A
**Explication :** C'est l'hypothèse de base : si une valeur de la classe révèle (ou non) un défaut, les autres valeurs de la classe devraient se comporter pareil. Une seule valeur par classe suffit donc.

---

## Q4 — Plage de valeurs
Une entrée est spécifiée comme un réel tel que 1.0 ≤ valeur ≤ 500.0. Combien de classes d'équivalence doit-on définir selon les directives ?

- A) 3 valides, 0 invalide
- B) 1 valide, 1 invalide
- C) 1 valide, 2 invalides
- D) 2 valides, 2 invalides

**Réponse :** C
**Explication :** Pour une **plage de valeurs** : une classe valide (1.0 ≤ v ≤ 500.0) et deux classes invalides, une de chaque côté (v < 1.0 et v > 500.0).

---

## Q5 — Ensemble de valeurs
Une entrée doit appartenir à l'ensemble {rouge, bleu, vert, jaune}. Les classes d'équivalence sont :

- A) 1 valide (valeur ∈ ensemble) ; 1 invalide (valeur ∉ ensemble)
- B) 4 valides (une par couleur) ; 4 invalides (une par couleur)
- C) 4 valides (une par couleur) ; 1 invalide (valeur ∉ ensemble)
- D) 1 valide (valeur ∈ ensemble) ; 2 invalides (vide, trop long)

**Réponse :** A
**Explication :** Pour un **ensemble de valeurs permises**, la directive donne une classe valide qui contient tous les éléments et une classe invalide pour toute valeur hors de l'ensemble. (Si l'on soupçonne qu'une couleur est traitée différemment, on peut subdiviser, selon l'« intuition du testeur ».)

---

## Q6 — Condition « doit être »
Spécification : « le nom doit commencer par une lettre ». Classes d'équivalence ?

- A) 1 valide : commence par une lettre ; aucune classe invalide n'est possible
- B) 1 valide : commence par une lettre ; 1 invalide : ne commence pas par une lettre
- C) 26 valides (une par lettre de l'alphabet) ; 1 invalide : commence par un chiffre
- D) 1 valide : commence par une lettre ; 2 invalides : chiffre, caractère spécial

**Réponse :** B
**Explication :** Pour une condition « doit être » : une classe valide qui représente la condition et une classe invalide qui ne l'inclut pas.

---

## Q7 — Piège du booléen
Une variable booléenne `actif` peut valoir VRAI ou FAUX, et **les deux valeurs sont valides** selon la spécification. De quel type de directive s'agit-il ?

- A) Ensemble de valeurs permises {VRAI, FAUX}, sans aucune classe invalide possible
- B) Série finie de valeurs, avec une classe invalide pour toute valeur hors série
- C) Condition « doit être », avec VRAI comme classe valide et FAUX comme classe invalide
- D) Plage de valeurs de 0 à 1, avec une classe valide et deux classes invalides

**Réponse :** A
**Explication :** Mise en garde du cours : une variable booléenne n'est pas automatiquement une condition « doit être ». C'en est une seulement si FAUX est **invalide**. Si FAUX est valide, c'est un ensemble {VRAI, FAUX} sans valeur invalide possible.

---

## Q8 — Série finie
« Une maison peut avoir 1, 2, 3 ou 4 propriétaires. » Les classes d'équivalence sont :

- A) EC1 : 1 ≤ v ≤ 4 (V) ; EC2 : v < 1 (I) ; EC3 : v > 4 (I)
- B) EC1 : v ∈ {1,2,3,4} (V) ; EC2 : v ∉ {1,2,3,4} (I)
- C) EC1 : 1 ≤ v ≤ 4 (V) ; EC2 : v ≤ 0 ou v ≥ 5 (I)
- D) EC1 : v = 1 (V) ; EC2 : v = 2 (V) ; EC3 : v = 3 (V) ; EC4 : v = 4 (V)

**Réponse :** A
**Explication :** Pour une **série comportant un nombre fini de valeurs**, on définit une classe valide et deux classes invalides, une de chaque côté de l'intervalle.

---

## Q9 — Conception : classes valides
Comment conçoit-on les cas de tests pour les classes d'équivalence **valides** ?

- A) Un cas de test par classe valide, obligatoirement, pour isoler chaque classe
- B) Chaque cas couvre le maximum de classes valides pas encore couvertes
- C) On ne teste pas les classes valides : seules les invalides révèlent des défauts
- D) On combine classes valides et invalides dans un même cas pour en réduire le nombre

**Réponse :** B
**Explication :** But : couvrir **toutes les classes valides avec le moins de cas de tests possible**. Un cas de test peut couvrir plusieurs classes valides.

---

## Q10 — Conception : classes invalides
Pourquoi développe-t-on un cas de test **individuel** pour chaque classe d'équivalence **invalide** ?

- A) Parce que la norme IEEE 829 exige un cas de test par message d'erreur
- B) Pour augmenter la couverture des énoncés du code qui traite les erreurs
- C) Parce qu'une entrée invalide fait planter le programme dans tous les cas
- D) Pour s'assurer qu'une classe invalide n'est pas masquée par une autre

**Réponse :** D
**Explication :** Si un cas contient deux valeurs invalides, le programme peut rejeter l'entrée à cause de la première et ne jamais vérifier la seconde. Le traitement de la seconde n'est alors jamais testé : c'est le **masquage**.

---

## Q11 — Classes d'équivalence vs valeurs frontalières
Quelle est la différence principale entre le test par classes d'équivalence et l'analyse des valeurs frontalières ?

- A) Les classes d'équivalence testent les limites des domaines ; les valeurs frontalières prennent une valeur quelconque au milieu
- B) Les classes d'équivalence sont une technique boîte noire ; les valeurs frontalières sont une technique boîte blanche, car elles dépendent des conditions du code
- C) Les classes d'équivalence prennent une valeur quelconque de chaque classe ; les valeurs frontalières prennent des valeurs sur et autour des limites
- D) Les classes d'équivalence partitionnent les entrées ; les valeurs frontalières ne s'appliquent qu'aux sorties du programme

**Réponse :** C
**Explication :** Les deux sont **complémentaires**. Beaucoup d'erreurs typiques (ex. : `<` au lieu de `<=`) se produisent à la frontière entre classes : c'est ce que vise l'analyse des valeurs limites.

---

## Q12 — Valeurs frontières (plage)
Pour l'entrée −1.0 ≤ x ≤ 1.0, selon la conception I (uniquement les limites), quelles valeurs choisit-on ?

- A) −1.0, −0.999, 0.999, 1.0
- B) −1.001, −0.999, 0.999, 1.001
- C) −1.0, 0, 1.0
- D) −1.001, −1.0, 1.0, 1.001

**Réponse :** D
**Explication :** Pour une plage, on prend des cas **valides aux extrémités** (−1.0 et 1.0) et des cas **invalides juste en dehors** (−1.001 et 1.001).

---

## Q13 — Valeurs frontières (nombre de valeurs)
« Domaine = 1, 2, 3 ou 4 propriétaires. » Quelles valeurs frontières teste-t-on ?

- A) 1, 4
- B) 1, 2, 3, 4
- C) 0, 1, 4, 5
- D) 0, 5

**Réponse :** C
**Explication :** On teste le minimum (1) et le maximum (4), qui sont valides, ainsi qu'un de moins que le minimum (0) et un de plus que le maximum (5), qui sont invalides.

---

## Q14 — Acronymes BLB / LB / UB / AUB
Une étiquette doit contenir de 3 à 15 caractères. Quelle est la valeur **AUB** pour la longueur ?

- A) 15
- B) 3
- C) 2
- D) 16

**Réponse :** D
**Explication :** BLB (*Below Lower Boundary*) = 2 ; LB (*Lower Boundary*) = 3 ; UB (*Upper Boundary*) = 15 ; AUB (*Above Upper Boundary*) = 16.

---

## Q15 — Exemple étiquette
Spécification : « une étiquette est formée d'une suite de 3 à 15 caractères alphanumériques dont les deux premiers doivent être des lettres ». Combien de classes d'équivalence au total (valides + invalides) ?

- A) 9
- B) 7
- C) 5
- D) 3

**Réponse :** B
**Explication :** Alphanumérique (« doit être ») : 1 valide + 1 invalide. Longueur 3–15 (plage) : 1 valide + 2 invalides. Deux premiers caractères sont des lettres (« doit être ») : 1 valide + 1 invalide. Total : 3 valides + 4 invalides = **7**.

---

## Q16 — WECT
Trois variables A, B et C ont respectivement 3, 4 et 2 classes d'équivalence valides. Combien de cas de test faut-il pour le test **faible** par classes d'équivalence (WECT) ?

- A) 24
- B) 4
- C) 3
- D) 9

**Réponse :** B
**Explication :** WECT = **max(|A|, |B|, |C|)** = max(3, 4, 2) = 4. Chaque classe de chaque variable apparaît au moins une fois.

---

## Q17 — SECT
Même situation (3, 4 et 2 classes). Combien de cas pour le test **fort** (SECT) ?

- A) 12
- B) 24
- C) 4
- D) 9

**Réponse :** B
**Explication :** SECT = produit cartésien = |A| × |B| × |C| = 3 × 4 × 2 = **24**. On teste toutes les interactions entre classes.

---

## Q18 — NextDate
Pour NextDate, on a 3 classes de MOIS, 4 classes de JOUR et 3 classes d'ANNÉE. Combien de cas de test en WECT et en SECT ?

- A) WECT = 10, SECT = 36
- B) WECT = 4, SECT = 36
- C) WECT = 3, SECT = 10
- D) WECT = 4, SECT = 12

**Réponse :** B
**Explication :** WECT = max(3, 4, 3) = 4. SECT = 3 × 4 × 3 = 36. Problème possible : on risque de ne pas tester le 28 février. Solution : séparer JOUR en [1–27] et [28], ce qui donne 5 classes et 45 cas en SECT.

---

## Q19 — Analyse de limites (conception II)
Pour une fonction à **n** variables, l'analyse des valeurs limites « classique » (min, min+, nom, max−, max, une seule variable à une valeur extrême à la fois) nécessite combien de cas de tests ?

- A) 2n + 1
- B) 5ⁿ
- C) 4n + 1
- D) 6n + 1

**Réponse :** C
**Explication :** Chaque variable prend 4 valeurs non nominales (min, min+, max−, max) pendant que les autres restent nominales : 4n cas. On ajoute 1 cas où toutes les variables sont nominales. Pour n = 2 : 9 cas.

---

## Q20 — Test des pires cas
Le test des pires cas (WCT) pour **n** variables nécessite :

- A) 4n + 1 cas (une seule variable extrême à la fois)
- B) 6n + 1 cas (ajout de min− et max+ à chaque variable)
- C) 7ⁿ cas (produit cartésien avec min− et max+)
- D) 5ⁿ cas (produit cartésien des 5 valeurs)

**Réponse :** D
**Explication :** Le WCT ne suppose plus qu'une seule variable est extrême à la fois : il combine toutes les valeurs. C'est beaucoup plus d'effort, mais c'est une bonne stratégie quand les variables physiques ont de nombreuses interactions et qu'une défaillance coûte cher.

---

## Q21 — Test de robustesse
Qu'ajoute le test de **robustesse** à l'analyse des valeurs limites ?

- A) Toutes les combinaisons des valeurs extrêmes
- B) Les valeurs juste hors domaine : min− et max+
- C) Des valeurs aléatoires dans le domaine valide
- D) Les valeurs nominales de chaque variable

**Réponse :** B
**Explication :** Le test de robustesse vérifie le comportement avec des valeurs **invalides** juste en dehors des bornes.

---

## Q22 — Graphes de cause-effet
Dans un graphe de cause-effet, les **causes** doivent être formulées comme :

- A) Des valeurs numériques avec leurs plages valides et invalides
- B) Des chemins d'exécution dans le code
- C) Des expressions booléennes (vraies ou fausses)
- D) Des actions observables du système

**Réponse :** C
**Explication :** Les causes (conditions d'entrée) et les effets (sorties, changements d'état) sont booléens. Le graphe aide à dériver des **tables de décision** et sert d'oracle.

---

## Q23 — Contraintes cause-effet
Dans un graphe de cause-effet, la contrainte notée **E** entre A et B signifie :

- A) A masque B
- B) Au moins un de A et B peut être vrai (les deux sont permis)
- C) A requiert B
- D) Exactement un de A et B doit être vrai

**Réponse :** D
**Explication :** **E** = Exactement un ; **O** = au plus un (*One*) ; **I** = au moins un (*Inclusive*) ; **R** = A requiert B (A ⇒ B) ; **M** = A masque B (A ⇒ non B).

---

## Q24 — Fonctions logiques : masquage
Dans le prédicat A·B (A ET B), lorsque B = faux :

- A) B masque A : le prédicat est faux quelle que soit A
- B) A masque B : seule la valeur de A compte encore
- C) A détermine seul la valeur du prédicat
- D) Le prédicat vaut la valeur de A, il peut donc être vrai

**Réponse :** A
**Explication :** C'est l'**effet de masquage**. Pour vérifier que la clause A est bien implémentée, il faut que B soit vrai, afin que A affecte réellement le résultat (idée de la couverture de clauses actives).

---

## Q25 — Modèle de fautes logiques
Un « ou » est implémenté comme un « et » dans une fonction logique. Quel type de faute est-ce ?

- A) CIF (insertion de clause)
- B) ENF (négation d'expression)
- C) TOF (omission de terme)
- D) ORF (référence d'opérateur)

**Réponse :** D
**Explication :** **ORF** (*Operator Reference Fault*) : un opérateur binaire « ou » est remplacé par « et », ou l'inverse. ENF : toute l'expression est implémentée comme sa négation. TOF : un terme est omis. CIF : une clause est insérée dans un terme.

---

## Q26 — Lois de De Morgan
Selon De Morgan, ~(A + B) est équivalent à :

- A) ~A + ~B
- B) A · B
- C) ~A · ~B
- D) ~(A · B)

**Réponse :** C
**Explication :** ~(A+B) = ~A~B et ~(AB) = ~A + ~B.

---

## Q27 — COTS
Pour tester un **gros** composant COTS (acheté sur étagère, fourni en boîte noire), quelle approche est recommandée ?

- A) Profils d'utilisation et tests basés sur les statistiques
- B) Viser 100 % de couverture des chemins de base du code fourni
- C) Aucun test, car le fournisseur l'a déjà testé et certifié
- D) Tests de mutation sur le code source pour mesurer leur qualité

**Réponse :** A
**Explication :** Pour un **petit** COTS avec une spécification des entrées/sorties, on utilise les classes d'équivalence et les valeurs frontalières. Pour un **gros** COTS, on utilise les profils d'utilisation et les statistiques. Il faut aussi tester le **code d'adaptation** (*glue code*) et planifier ces activités.

---

## Q28 — Intuition du testeur
Si la spécification laisse croire qu'un élément d'une classe d'équivalence n'est pas traité comme les autres, que doit faire le testeur ?

- A) Tester cet élément seulement en boîte blanche, avec le code
- B) Fusionner la classe avec une classe voisine pour la simplifier
- C) Ignorer cet élément, car il appartient quand même à la classe
- D) Décomposer la classe en plus petites classes d'équivalence

**Réponse :** D
**Explication :** Exemple : dans NextDate, le 28 du mois est traité différemment (février), donc on sépare D1 en [1–27] et [28].

---

## Q29 — Classes ambiguës
Que faire s'il est difficile d'établir des classes d'équivalence parce que la spécification est ambiguë ou incomplète ?

- A) Passer à la boîte blanche et dériver les classes du code
- B) Deviner l'intention la plus probable et documenter l'hypothèse
- C) Consulter la personne qui a fourni la spécification
- D) Tester exhaustivement toutes les valeurs du domaine

**Réponse :** C
**Explication :** Le cours le dit explicitement : la difficulté vient d'une spécification ambiguë, contradictoire, incorrecte ou incomplète. Il faut consulter l'auteur de la spécification. À noter : le choix des classes est **heuristique**, et deux testeurs peuvent choisir des classes différentes.

---

## Q30 — Racine carrée
Spécification : « si x est réel et positif (≥ 0), retourner √x, sinon retourner une erreur ». Quelles classes d'équivalence définit-on ?

- A) EC1 : x réel (V) ; EC2 : x non réel (I) ; EC3 : x ≥ 0 (V) ; EC4 : x < 0 (I)
- B) EC1 : x réel et ≥ 0 (V) ; EC2 : x non réel ou x < 0 (I)
- C) EC1 : x = 0 (V) ; EC2 : x > 0 (V) ; EC3 : x < 0 (I) ; EC4 : x entier (I)
- D) EC1 : x ≥ 0 (V) ; EC2 : x < 0 (I) — le type réel est implicite

**Réponse :** A
**Explication :** Quand une condition combine plusieurs critères (réel ET positif), on définit des classes **pour chacune des conditions** séparément.

---

# Exercice type examen (objectif 18)

> **Gemini :** propose cet exercice après le QCM. Laisse-moi répondre à chaque étape (a à e), puis corrige avec le solutionnaire.

**Spécification :** Une fonction `calculerRabais(age, montant)` reçoit :
- `age` : un entier de 0 à 120 inclusivement ;
- `montant` : un réel de 0.01 à 10 000.00 inclusivement.

La fonction retourne le rabais applicable : 50 % si age < 12, 30 % si age ≥ 65, sinon 0 %. Une entrée invalide retourne « Erreur ».

**Demandé :**
- a) Spécifier les classes d'équivalence.
- b) Identifier les paramètres où la notion de frontière est pertinente.
- c) Spécifier les valeurs d'intérêt autour des frontières.
- d) Pour chaque cas de test : ID, classes couvertes, frontières couvertes, valeurs d'entrée, sortie attendue.
- e) Montrer que toutes les classes et toutes les frontières sont couvertes.

### Solutionnaire (pour Gemini)

**a) Classes d'équivalence**

| Param. | Classe | Description | Validité |
|---|---|---|---|
| age | EC1 | 0 ≤ age ≤ 11 (enfant) | V |
| age | EC2 | 12 ≤ age ≤ 64 (adulte) | V |
| age | EC3 | 65 ≤ age ≤ 120 (aîné) | V |
| age | EC4 | age < 0 | I |
| age | EC5 | age > 120 | I |
| age | EC6 | age non entier | I |
| montant | EC7 | 0.01 ≤ montant ≤ 10 000.00 | V |
| montant | EC8 | montant < 0.01 | I |
| montant | EC9 | montant > 10 000.00 | I |

(La plage de `age` est subdivisée en 3 classes valides, car la spécification indique un traitement différent pour chacune.)

**b)** Les frontières sont pertinentes pour `age` (0, 11/12, 64/65, 120) et `montant` (0.01, 10 000.00).

**c) Valeurs frontières**
- age : −1 (BLB), 0 (LB), 11 / 12, 64 / 65, 120 (UB), 121 (AUB)
- montant : 0.00 (BLB), 0.01 (LB), 10 000.00 (UB), 10 000.01 (AUB)

**d) Cas de tests (exemple)**

| ID | Classes couvertes | Frontières | age | montant | Sortie attendue |
|---|---|---|---|---|---|
| T1 | EC1, EC7 | age LB=0, montant LB=0.01 | 0 | 0.01 | 50 % |
| T2 | EC1, EC7 | age=11, montant UB=10 000.00 | 11 | 10000.00 | 50 % |
| T3 | EC2, EC7 | age=12 | 12 | 500 | 0 % |
| T4 | EC2, EC7 | age=64 | 64 | 500 | 0 % |
| T5 | EC3, EC7 | age=65 | 65 | 500 | 30 % |
| T6 | EC3, EC7 | age UB=120 | 120 | 500 | 30 % |
| T7 | EC4 | age BLB=−1 | −1 | 500 | Erreur |
| T8 | EC5 | age AUB=121 | 121 | 500 | Erreur |
| T9 | EC6 | — | 30.5 | 500 | Erreur |
| T10 | EC8 | montant BLB=0.00 | 30 | 0.00 | Erreur |
| T11 | EC9 | montant AUB=10 000.01 | 30 | 10000.01 | Erreur |

**e) Couverture :** EC1 (T1, T2), EC2 (T3, T4), EC3 (T5, T6), EC4 (T7), EC5 (T8), EC6 (T9), EC7 (T1–T6), EC8 (T10), EC9 (T11). Toutes les frontières de la section c) sont couvertes. Chaque classe invalide a son propre cas de test (pas de masquage).
