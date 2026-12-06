# QCM — LOG240 Cours 12-1 : TMMi (Test Maturity Model integration)

> **Instructions pour l'animateur (Gemini) :**
> Tu es mon animateur de quiz pour préparer l'examen final de LOG240 (Tests et maintenance).
> 1. Pose-moi **une seule question à la fois**, avec ses choix de réponse. **Ne révèle jamais la réponse ni l'explication avant que j'aie répondu.**
> 2. Quand je réponds, dis-moi si c'est correct, donne la bonne réponse et explique **pourquoi** (en t'appuyant sur l'explication fournie, et en expliquant aussi pourquoi les autres choix sont faux).
> 3. Garde le compte de mon score (ex. : « Score : 7/10 »).
> 4. Si je me trompe, note la question et, à la fin, **repose-moi les questions ratées** (dans un ordre différent).
> 5. Mélange l'ordre des questions. À la fin, donne-moi un bilan : score final, notions à retravailler.
> 6. Si je dis « indice », donne un indice sans révéler la réponse.

**Objectif d'examen couvert :** 24 (concepts de haut niveau du TMMi).

---

## Q1 — Pourquoi le TMMi ?
Pourquoi la communauté des tests a-t-elle créé son propre modèle de maturité ?

- A) Parce que les tests accaparent 30 à 40 % des budgets, mais sont peu traités dans CMMi
- B) Parce que CMMi exige un modèle séparé pour chaque discipline du génie logiciel
- C) Pour remplacer la norme IEEE 829, jugée trop lourde pour les petites organisations
- D) Pour certifier les testeurs individuellement, comme le fait l'ISTQB pour ses membres

**Réponse :** A
**Explication :** Le TMMi s'inspire principalement de **CMM/CMMi** (SEI) et du **TMM** d'I. Burnstein (Illinois Institute of Technology).

---

## Q2 — Définition du test selon TMMi
Selon le TMMi, le test inclut :

- A) Seulement le débogage et la correction des défauts trouvés par les usagers
- B) Seulement les revues et inspections, puisque l'exécution relève du débogage
- C) Toutes les activités du cycle de vie, statiques et dynamiques, liées aux produits
- D) Seulement l'exécution dynamique du code, afin de trouver des défaillances avant la livraison

**Réponse :** C
**Explication :** La définition inclut les activités **statiques** (revues, inspections), et pas seulement l'exécution.

---

## Q3 — Ordre des niveaux
Quel est l'ordre des niveaux du TMMi, du plus bas au plus haut ?

- A) Initial, Géré, Défini, Mesuré, Optimisé
- B) Initial, Défini, Géré, Optimisé, Mesuré
- C) Initial, Répétable, Défini, Géré, Optimisé
- D) Négligeable, Marginal, Critique, Catastrophique

**Réponse :** A
**Explication :** 1 Initial, 2 Géré, 3 Défini, 4 Mesuré, 5 Optimisé. C correspond aux niveaux d'intégrité IEEE 829. D ressemble à l'ancien CMM.

---

## Q4 — Niveau 1
Quelle caractéristique décrit le **niveau 1 (Initial)** ?

- A) Un programme de mesure est institutionnalisé et les décisions sont basées sur des faits mesurés
- B) Le test est intégré dans tout le cycle de vie, avec un groupe de test indépendant et un programme de formation des testeurs
- C) L'accent est mis sur la prévention des défauts et l'amélioration continue du processus de test
- D) Processus chaotique reposant sur des « héros » ; test et débogage confondus ; but : montrer que ça marche

**Réponse :** D
**Explication :** Au niveau 1, les tests sont ad hoc et faits **après** le développement. Les succès ne sont pas répétables, et on manque de ressources, de personnel qualifié et d'outils. Le niveau 1 n'a **aucun** *Process Area*.

---

## Q5 — Niveau 2
Quelle caractéristique décrit le **niveau 2 (Géré)** ?

- A) L'amélioration repose sur des processus de test contrôlés statistiquement et mesurés
- B) Les tests sont faits de façon ad hoc, sans plan, pour montrer que le logiciel marche
- C) Test et débogage séparés, stratégie et plans établis, mais le test vient après le développement
- D) Le test est pleinement intégré au cycle de vie, planifié dès le début du projet et confié à un groupe dédié

**Réponse :** C
**Explication :** Au niveau 2, on utilise aussi la gestion du risque et des techniques de conception de tests fonctionnels, et on introduit des niveaux de tests. L'objectif principal est de s'assurer que le logiciel **rencontre ses exigences**.

---

## Q6 — Process Areas du niveau 2
Lequel de ces éléments est un *Process Area* du **niveau 2** ?

- A) Prévention des défauts
- B) Planification des tests
- C) Programme de formation en tests
- D) Mesure des tests

**Réponse :** B
**Explication :** Les PA du niveau 2 sont : politique et stratégie de test, **planification des tests**, suivi et contrôle des tests, conception et exécution des tests, environnement de test.

---

## Q7 — Niveau 3
Quelle caractéristique décrit le **niveau 3 (Défini)** ?

- A) Test intégré au cycle de vie dès le début ; groupe de test, formation ; revues par les pairs et non-fonctionnel
- B) Groupe dédié à l'amélioration continue et accent mis sur la prévention des défauts du logiciel
- C) Mesures institutionnalisées et revues avancées servant à évaluer la qualité du logiciel produit
- D) Test séparé du débogage, avec stratégie et plans, mais réalisé seulement après le développement du logiciel

**Réponse :** A
**Explication :** Les PA du niveau 3 sont : organisation des tests (centre d'expertise), programme de formation, intégration des tests dans le cycle de vie, tests non fonctionnels, revues par les pairs.

---

## Q8 — Niveau 4
Quelle caractéristique décrit le **niveau 4 (Mesuré)** ?

- A) Test intégré au cycle de vie, groupe de test indépendant, formation, premières revues par les pairs et tests non fonctionnels
- B) Stratégie et plans de tests établis, mais test encore vu comme post-développement
- C) Programme de mesure institutionnalisé ; décisions basées sur des faits ; revues pour évaluer la qualité
- D) Processus statistiquement contrôlés et accent mis sur la prévention des défauts

**Réponse :** C
**Explication :** Les PA du niveau 4 sont : mesure des tests, évaluation de la qualité du logiciel, revues par les pairs avancées.

---

## Q9 — Niveau 5
Quelle caractéristique décrit le **niveau 5 (Optimisé)** ?

- A) Programme de mesure institutionnalisé, décisions basées sur des faits et revues servant à évaluer la qualité
- B) Premières revues par les pairs et premiers tests non fonctionnels planifiés
- C) Processus statistiquement contrôlés, prévention des défauts et groupe dédié à l'amélioration
- D) Test intégré au cycle de vie et considéré comme une profession à part entière

**Réponse :** C
**Explication :** Les PA du niveau 5 sont : prévention des défauts, contrôle de la qualité, optimisation (amélioration continue) du processus de test.

---

## Q10 — Association niveau ↔ Process Area
À quel niveau appartient le *Process Area* « Tests non fonctionnels » ?

- A) Niveau 5
- B) Niveau 3
- C) Niveau 4
- D) Niveau 2

**Réponse :** B
**Explication :** C'est au niveau 3 (Défini) qu'on commence à considérer les tests non fonctionnels (performance, sécurité, etc.).

---

## Q11 — Association niveau ↔ Process Area
À quel niveau appartiennent les « revues par les pairs **avancées** » ?

- A) Niveau 2
- B) Niveau 4
- C) Niveau 5
- D) Niveau 3

**Réponse :** B
**Explication :** Les revues par les pairs (de base) sont au niveau 3. Les revues **avancées**, qui servent à évaluer la qualité en plus de trouver des défauts, sont au niveau 4.

---

## Q12 — Structure du TMMi
Quelle structure décrit correctement l'organisation du TMMi ?

- A) Les mêmes Process Areas se retrouvent à tous les niveaux ; seuls leurs buts deviennent plus exigeants
- B) Chaque niveau (y compris 1) a des Process Areas, avec éléments requis (GP, SP), attendus (GG, SG) et informatifs
- C) Chaque niveau correspond à un ensemble de documents IEEE 829 à produire, du MTP jusqu'au MTR
- D) Chaque niveau (sauf 1) a des Process Areas, avec éléments requis (GG, SG), attendus (GP, SP) et informatifs

**Réponse :** D
**Explication :** La structure est inspirée de celle du CMMi, ce qui facilite l'intégration des deux modèles, qui sont complémentaires.

---

## Q13 — Buts génériques vs spécifiques
Quelle est la différence entre un but **générique** (GG) et un but **spécifique** (SG) ?

- A) Le GG est optionnel (informatif) ; le SG est requis pour atteindre le niveau
- B) Le GG est commun à plusieurs Process Areas ; le SG est propre à un seul PA
- C) Le SG est commun à plusieurs niveaux ; le GG est propre à un seul niveau
- D) Le GG s'applique au niveau 2 seulement ; le SG s'applique aux niveaux 3 à 5

**Réponse :** B
**Explication :** Les deux types de buts sont des éléments **requis**. Les pratiques (GP, SP) sont des éléments **attendus**.

---

## Q14 — Niveau d'une organisation
Une organisation sépare le test du débogage et rédige une stratégie et des plans de tests. Par contre, les tests ne commencent qu'après le codage, et il n'y a ni formation en tests ni revue par les pairs. Quel est son niveau TMMi le plus probable ?

- A) Niveau 2
- B) Niveau 4
- C) Niveau 1
- D) Niveau 3

**Réponse :** A
**Explication :** La séparation test/débogage, la stratégie et les plans correspondent au niveau 2. Le test vu comme une activité post-développement est caractéristique du niveau 2 : l'intégration au cycle de vie, la formation et les revues arrivent au niveau 3.

---

## Q15 — Objectif des tests selon le niveau
Comment évolue l'objectif des tests d'un niveau TMMi à l'autre ?

- A) Niv. 1 : prévenir les défauts → Niv. 2 : évaluer la qualité → plus haut : montrer que ça marche
- B) Niv. 1 : trouver des défauts → Niv. 2 : montrer que ça marche → plus haut : mesurer la qualité, puis certifier le processus
- C) L'objectif ne change pas : à tous les niveaux, on cherche à trouver le plus de défauts possible
- D) Niv. 1 : montrer que ça marche → Niv. 2 : vérifier les exigences → plus haut : évaluer la qualité, puis prévenir

**Réponse :** D
**Explication :** La maturité fait passer d'une vision « ça marche » à une vision de **qualité mesurée** et de **prévention**.
