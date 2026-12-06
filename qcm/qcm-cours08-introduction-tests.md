# QCM — LOG240 Cours 08 : Introduction aux tests de logiciel

> **Instructions pour l'animateur (Gemini) :**
> Tu es mon animateur de quiz pour préparer l'examen final de LOG240 (Tests et maintenance).
> 1. Pose-moi **une seule question à la fois**, avec ses choix de réponse. **Ne révèle jamais la réponse ni l'explication avant que j'aie répondu.**
> 2. Quand je réponds, dis-moi si c'est correct, donne la bonne réponse et explique **pourquoi** (en t'appuyant sur l'explication fournie, et en expliquant aussi pourquoi les autres choix sont faux).
> 3. Garde le compte de mon score (ex. : « Score : 7/10 »).
> 4. Si je me trompe, note la question et, à la fin, **repose-moi les questions ratées** (dans un ordre différent).
> 5. Mélange l'ordre des questions. À la fin, donne-moi un bilan : score final, notions à retravailler.
> 6. Si je dis « indice », donne un indice sans révéler la réponse.

**Objectifs d'examen couverts :** 1 (erreur/défaut/défaillance), 2 (tester vs déboguer), 3 (modèle en V), 4 (principes de tests), 5 (objectif du testeur), 6 (boîte noire vs boîte blanche).

---

## Q1 — Erreur / défaut / défaillance
Selon la norme ISO 24765, une **erreur** (*error*) est :

- A) Un problème observable lors de l'exécution du logiciel
- B) Une action humaine qui produit un résultat incorrect
- C) L'incapacité du système à accomplir une fonction requise
- D) Une imperfection présente dans le code source

**Réponse :** B
**Explication :** L'erreur est l'**action humaine** (ex. : un malentendu du programmeur). Le **défaut** (imperfection dans le code) est la conséquence de l'erreur dans le logiciel. La **défaillance** (problème observable, incapacité à accomplir une fonction) est la manifestation observable à l'exécution.

---

## Q2 — Chaîne causale
Quel est l'ordre causal correct ?

- A) Erreur → Défaillance → Défaut
- B) Défaillance → Défaut → Erreur
- C) Erreur → Défaut → Défaillance
- D) Défaut → Erreur → Défaillance

**Réponse :** C
**Explication :** Une erreur humaine introduit un défaut (faute) dans le logiciel. Ce défaut, s'il est exécuté dans les bonnes conditions, provoque une défaillance (panne observable).

---

## Q3 — Défaut sans défaillance
Un défaut est présent dans une méthode qui n'est jamais appelée en production. Que peut-on affirmer ?

- A) C'est une erreur humaine, et non un défaut du logiciel
- B) Un défaut ne cause pas nécessairement une défaillance
- C) Ce n'est pas un défaut puisqu'il ne provoque rien
- D) Il y a forcément eu une défaillance

**Réponse :** B
**Explication :** Selon la définition, un défaut **pourra** causer une défaillance s'il n'est pas corrigé. Si le code fautif n'est jamais exécuté (ou jamais avec les entrées problématiques), aucune défaillance n'est observée, mais le défaut existe quand même.

---

## Q4 — Ariane 5
Lors du vol 501 d'Ariane 5, une conversion `y = int16(x)` sans gestion d'exception a causé l'autodestruction de la fusée à 40 secondes. La conversion non protégée dans le code est :

- A) Un défaut
- B) Une défaillance
- C) Une erreur
- D) Un oracle

**Réponse :** A
**Explication :** La conversion mal gérée **dans le code** est le défaut. La décision humaine de ne pas gérer l'exception est l'erreur. L'explosion de la fusée est la défaillance.

---

## Q5 — Défaillance (ISO 25000)
Une **défaillance** est :

- A) Une imperfection introduite dans le code ou la documentation, à la suite d'une erreur humaine
- B) La cessation de l'aptitude du produit à accomplir une fonction requise dans les limites spécifiées
- C) Un test qui échoue parce que l'oracle utilisé pour prédire le résultat attendu était lui-même faux
- D) L'action humaine, comme un malentendu sur la spécification, qui produit un résultat incorrect

**Réponse :** B
**Explication :** C'est la définition ISO 25000. La défaillance est **dynamique et observable**. Une imperfection dans le code est un **défaut** ; l'action humaine qui l'a causée est une **erreur**.

---

## Q6 — Tester vs déboguer
Quelle affirmation décrit correctement la différence entre tester et déboguer ?

- A) Tester vise à révéler des défaillances ou gagner confiance ; déboguer vise à localiser le défaut, le corriger et retester
- B) Ce sont deux étapes d'une même activité, toutes deux réalisées par le testeur indépendant après le codage
- C) Tester est fait par le développeur sur son propre code ; déboguer est fait par l'équipe de test indépendante
- D) Tester consiste à localiser et corriger les défauts ; déboguer consiste à exécuter le logiciel pour révéler des défaillances

**Réponse :** A
**Explication :** Le test révèle la présence de problèmes. Le débogage (localisation de défauts) trouve **où** se trouve le défaut, le **répare**, puis **teste à nouveau**. Le cours précise que ce n'est **pas** le travail du testeur de déboguer.

---

## Q7 — Cas de test
Selon le cours, un cas de test doit contenir :

- A) Des données d'entrée, des conditions d'exécution et les sorties attendues
- B) Des données d'entrée, le code source de l'unité testée et les sorties obtenues à l'exécution
- C) Les sorties obtenues, les défauts trouvés et le temps d'exécution mesuré
- D) Des données d'entrée, le nom du testeur responsable et la date prévue d'exécution du test

**Réponse :** A
**Explication :** Un cas de test contient : les **données d'entrée**, les **conditions d'exécution** (ex. : état de la base de données, configuration matérielle) et les **sorties attendues**. Sans sorties attendues, on ne peut pas juger du résultat (principe 4).

---

## Q8 — Stub vs driver
On teste le module `Calcul`. Il appelle `BaseDeDonnees`, qui n'est pas encore écrit, et il est appelé par `Interface`, qui n'est pas encore écrit non plus. Il faut donc :

- A) Deux stubs
- B) Un driver pour `Interface` et un stub pour `BaseDeDonnees`
- C) Un stub pour `Interface` et un driver pour `BaseDeDonnees`
- D) Deux drivers

**Réponse :** B
**Explication :** Le **stub** remplace un composant **dont dépend** le composant testé (un appelé, ici `BaseDeDonnees`). Le **driver** remplace un composant **qui dépend** du composant testé (un appelant, ici `Interface`). Truc : le **D**river est au-**D**essus, le **S**tub est en de**S**sous.

---

## Q9 — Oracle
Dans le processus de test, un **oracle** est :

- A) Le responsable de l'équipe de test, qui décide quand les tests peuvent s'arrêter
- B) N'importe quel moyen (personne, spécification, programme) permettant de prédire le résultat attendu
- C) Un outil qui exécute automatiquement les cas de test, puis compare les journaux d'exécution entre deux versions
- D) Une base de données qui recense les défauts trouvés et leur statut de correction

**Réponse :** B
**Explication :** L'oracle fournit les **résultats attendus**, qui sont comparés aux résultats obtenus. Ce peut être une spécification, un expert, un autre programme, un calcul manuel, etc.

---

## Q10 — Vérification vs validation
Laquelle de ces activités est de la **vérification** (au sens IEEE) ?

- A) Des utilisateurs bêta utilisent le logiciel en conditions réelles et signalent les problèmes rencontrés
- B) Le client confirme, lors d'une démonstration, que le système répond bien à ses besoins réels
- C) Le client exécute des tests d'acceptation dans son propre environnement pour approuver la livraison
- D) Une inspection par les pairs du document de conception pour vérifier qu'il respecte la spécification

**Réponse :** D
**Explication :** La **vérification** détermine si les produits d'une phase respectent les conditions imposées au début de cette phase (« construit-on le produit correctement ? »), notamment par des inspections et des revues. La **validation** détermine si les exigences sont satisfaites (« construit-on le bon produit ? »), habituellement en exécutant des tests (ex. : tests d'acceptation, tests bêta, confirmation par le client).

---

## Q11 — Modèle en V
Dans le modèle en V, à quelle phase de développement les **tests d'intégration** devraient-ils être **planifiés et conçus** ?

- A) Codage, juste avant l'exécution
- B) Spécification (système)
- C) Conception architecturale
- D) Analyse des besoins (exigences)

**Réponse :** C
**Explication :** Correspondance du V : besoins → test d'acceptation ; spécification/analyse → test système ; conception → test d'intégration ; conception détaillée/classes → test unitaire. Les tests se **planifient tôt** et s'**exécutent tard**.

---

## Q12 — Modèle en V (acceptation)
Les tests d'**acceptation** sont conçus à partir de :

- A) De la conception détaillée des modules
- B) Des diagrammes de classes et de séquence
- C) Des besoins / exigences de l'utilisateur
- D) Du code source et de ses commentaires

**Réponse :** C
**Explication :** Besoins → test d'acceptation. Développer tôt les tests d'acceptation permet aussi de vérifier que les exigences sont **testables**.

---

## Q13 — Modèle en V augmenté
Qu'est-ce que le modèle en V « augmenté » (Burnstein) ajoute au modèle en V classique ?

- A) Il ajoute une phase de tests de régression automatisés après chaque livraison, sans modifier les autres phases
- B) À chaque phase de développement, il ajoute la planification et la conception des tests du niveau correspondant, et des revues
- C) Il regroupe tous les niveaux de tests en une seule grande phase exécutée à la fin, une fois le code complètement terminé et intégré
- D) Il remplace les tests dynamiques par des preuves formelles et des inspections pour chacun des livrables

**Réponse :** B
**Explication :** Dans un monde idéal, les activités de test commencent **dès les besoins** : on fait des revues et inspections de chaque livrable et on prépare les plans et cas de test de chaque niveau. Cela détecte les défauts tôt (pas de propagation), identifie les exigences non testables et réduit la pression en fin de projet.

---

## Q14 — Exigence testable
Laquelle de ces exigences est **testable** ?

- A) « Le système doit être convivial et facile à utiliser pour l'ensemble des utilisateurs visés »
- B) « Le temps de réponse doit rester raisonnable, même lorsque le système est sous forte charge »
- C) « Le temps de réponse est inférieur à 1,5 s pour 95 % des requêtes sous charge moyenne »
- D) « Le système doit être rapide et ne jamais faire attendre l'utilisateur de façon excessive »

**Réponse :** C
**Explication :** Une exigence testable est **quantifiée et mesurable**. « Convivial », « raisonnable » et « rapide » sont vagues : on ne peut pas écrire de test avec une sortie attendue précise.

---

## Q15 — Principes de tests (vrai/faux)
« On a trouvé 15 défauts dans le module A et 2 dans le module B. Le module A est maintenant probablement plus fiable que B. » Cet énoncé est :

- A) Conforme, car les 15 défauts de A ont été corrigés alors que B n'a presque pas été testé
- B) Conforme : plus on a trouvé et corrigé de défauts dans un module, plus ce module devient fiable
- C) Non conforme : la probabilité qu'il reste des défauts est proportionnelle au nombre déjà trouvés
- D) Non conforme, car on ne peut rien conclure sans connaître la complexité cyclomatique des modules

**Réponse :** C
**Explication :** Principe 6 : la probabilité qu'il existe des défauts additionnels dans un composant est **proportionnelle** au nombre de défauts déjà détectés dans ce composant. Les défauts ont tendance à se regrouper, donc il faut continuer d'investiguer A.

---

## Q16 — Principes de tests
Quel énoncé est **conforme** aux principes de tests étudiés ?

- A) Les tests devraient être réalisés par le programmeur qui a écrit le code, car il le connaît mieux
- B) Un bon cas de test est un cas de test qui réussit (passe)
- C) La sortie attendue peut être déterminée après l'exécution du test
- D) Des cas de test devraient être développés pour les entrées valides **et** invalides

**Réponse :** D
**Explication :** Principe 5. « Un bon cas de test réussit » est faux : un **bon** cas de test a une forte probabilité de **révéler un défaut** non détecté (principe 2). « Le programmeur teste son propre code » est faux : les tests doivent être faits par un groupe **indépendant** (principe 7), car le programmeur reste fidèle aux données qui font fonctionner son programme. « La sortie attendue après l'exécution » est faux : le cas de test doit **spécifier la sortie attendue** (principe 4).

---

## Q17 — Dijkstra
Selon Dijkstra (1972), le test de programme :

- A) Peut prouver qu'un programme est correct
- B) Est inutile si on fait des inspections
- C) Garantit la fiabilité lorsque la couverture est de 100 %
- D) Peut montrer la présence de bugs, mais jamais leur absence

**Réponse :** D
**Explication :** Aucune certitude absolue ne peut être déduite du test. C'est pourquoi le test doit être combiné à d'autres activités de vérification, comme les inspections.

---

## Q18 — Objectif principal du testeur
Quel est le principal objectif du testeur ?

- A) Localiser et corriger les défauts du code avant la livraison, à la place des développeurs
- B) Démontrer que le logiciel fonctionne correctement en exécutant les scénarios prévus par le client
- C) Prouver l'absence de défauts en couvrant toutes les combinaisons d'entrées possibles du logiciel
- D) Révéler des défauts avec des tests bien choisis (selon budget et temps) et ainsi évaluer la qualité

**Réponse :** D
**Explication :** Le rôle du testeur est perçu comme « destructeur » : révéler des défauts et trouver les circonstances où le logiciel ne fonctionne pas tel qu'attendu. Il doit choisir intelligemment un sous-ensemble d'entrées qui **maximise la probabilité de révéler des défauts**. A correspond à la vision d'une organisation immature (TMMi niveau 1).

---

## Q19 — Test exhaustif
Pourquoi utilise-t-on des classes d'équivalence plutôt que le test exhaustif ?

- A) Parce que le test exhaustif est la plupart du temps impossible (ex. : factorielle sur tous les entiers)
- B) Parce que le test exhaustif produit trop de faux positifs et rend l'analyse des résultats difficile
- C) Parce que les classes d'équivalence garantissent l'absence de défauts dans chaque partition testée
- D) Parce que la norme IEEE 829 interdit le test exhaustif pour les niveaux d'intégrité 1 et 2

**Réponse :** A
**Explication :** Le domaine d'entrée est généralement immense ou infini. Le critère de test regroupe les entrées en classes d'équivalence, et on choisit une entrée par classe.

---

## Q20 — Propriété de continuité
« Si un logiciel fonctionne correctement avec une charge W1, il fonctionnera avec toute charge W2 ≤ W1. » Cet énoncé :

- A) Est vrai seulement si le logiciel a été testé en boîte blanche avec une couverture complète
- B) Est vrai seulement pour les systèmes temps réel
- C) Est faux : la propriété de continuité ne s'applique pas au logiciel
- D) Est vrai : comme pour un pont, s'il supporte une charge élevée, il supporte une charge moindre

**Réponse :** C
**Explication :** Pour un pont, de petites différences de conditions donnent un comportement similaire. Pour un logiciel, une petite différence d'entrée peut provoquer un comportement **totalement différent**.

---

## Q21 — Boîte noire
Les tests boîte noire sont conçus à partir de :

- A) Le graphe de flux de contrôle du programme et sa complexité cyclomatique
- B) Les définitions et utilisations des variables du programme
- C) La structure interne du code et ses chemins d'exécution
- D) La spécification (pré- et post-conditions), sans égard au code

**Réponse :** D
**Explication :** En boîte noire (tests fonctionnels, basés sur les spécifications), le testeur sait **ce que** fait le logiciel, mais pas **comment**. Ces tests sont applicables à **tous les niveaux** (unité, intégration, système).

---

## Q22 — Fonctionnalité manquante
Une fonctionnalité exigée dans la spécification n'a **jamais été implémentée**. Quelle approche peut la révéler ?

- A) Boîte noire
- B) La couverture de 100 % des énoncés
- C) Aucune des deux
- D) Boîte blanche seulement

**Réponse :** A
**Explication :** La boîte blanche se base sur le code existant : elle ne peut pas révéler une fonctionnalité **manquante** (non codée). La boîte noire part de la spécification, donc elle teste ce qui **devrait** exister.

---

## Q23 — Fonctionnalité inattendue
Le code contient une fonctionnalité **non spécifiée** (indésirable). Quelle approche est la mieux placée pour la révéler ?

- A) Boîte blanche
- B) Test d'acceptation
- C) Test alpha
- D) Boîte noire

**Réponse :** A
**Explication :** La boîte noire ne teste que ce qui est dans la spécification. Une fonctionnalité **inattendue** n'y figure pas. En examinant le code (boîte blanche), on exerce toute la structure, y compris le code non spécifié.

---

## Q24 — Avantages / inconvénients
Laquelle de ces caractéristiques s'applique à la **boîte blanche** ?

- A) Permet d'être certain de la couverture, mais s'applique plutôt aux unités et à l'intégration
- B) S'adapte facilement à tous les niveaux de granularité, jusqu'au test du système complet
- C) Dépend surtout de la notation et du niveau de détail des spécifications fournies par le client
- D) Ne permet pas de savoir jusqu'à quel point le système a réellement été testé

**Réponse :** A
**Explication :** La boîte blanche est basée sur la couverture du flux de contrôle et de données. On **mesure** précisément ce qui a été exercé, mais l'approche est coûteuse, donc appliquée à de « petits » éléments (unité, intégration). Les autres choix décrivent la boîte noire.

---

## Q25 — Exemple Max
```
if x > y then Max := x;
else          Max := x;   -- faute !
```
Quel jeu de tests **détecte** la faute ?

- A) {(x=10, y=1)}
- B) {(x=3, y=2), (x=2, y=3)}
- C) {(x=7, y=0), (x=8, y=2)}
- D) {(x=3, y=2), (x=4, y=3), (x=5, y=1)}

**Réponse :** B
**Explication :** Seul B exécute la branche `else` (x ≤ y), qui contient la faute : avec (2,3), le programme retourne 2 au lieu de 3. A a plus de tests, mais ils passent tous par la même branche. **La couverture compte plus que le nombre de tests.**

---

## Q26 — Qualités du logiciel
Un programme qui **agit raisonnablement sous des conditions sévères, inhabituelles ou illégales** est dit :

- A) Fiable
- B) Correct
- C) Portable
- D) Robuste

**Réponse :** D
**Explication :** **Correct** = obéit à sa spécification (on ne peut pas le prouver par les tests). **Fiable** = défaillances rares (approximation statistique). **Robuste** = comportement raisonnable dans des conditions anormales.

---

## Q27 — Niveaux de test : système vs acceptation
Quelle affirmation est correcte ?

- A) Les deux sont faits par le client et comparent le logiciel à ses besoins réels : le test système en laboratoire, puis le test d'acceptation dans l'environnement de production
- B) Le test système compare le logiciel aux besoins de l'utilisateur (validation), fait par le client ; le test d'acceptation le compare aux spécifications, fait par les développeurs
- C) Les deux comparent le logiciel aux spécifications des besoins (vérification) ; seule l'équipe qui les exécute change : les développeurs, puis le client
- D) Le test système compare le logiciel aux spécifications (vérification), fait par les développeurs ; le test d'acceptation le compare aux besoins de l'utilisateur (validation), fait par le client

**Réponse :** D
**Explication :** Test système = **vérification**, par l'équipe de développement. Test d'acceptation = **validation**, par le client, qui connaît l'environnement réel d'utilisation.

---

## Q28 — Traitement des fautes
Les inspections font partie de quelle catégorie de traitement des fautes ?

- A) Évitement de fautes
- B) Tolérance aux fautes
- C) Redondance modulaire
- D) Transactions atomiques

**Réponse :** A
**Explication :** Selon le schéma du cours : **évitement** (méthodologie de conception, inspections, vérification, gestion des configurations), **détection** (tests, débogage) et **tolérance** (transactions atomiques, redondance modulaire).

---

## Q29 — Indépendance des testeurs
Pourquoi les testeurs devraient-ils être hiérarchiquement indépendants des développeurs ?

- A) Parce que la norme ISO 9001 exige une équipe de test séparée pour tous les projets logiciels, quelle que soit leur taille
- B) Parce que les développeurs n'ont pas la formation nécessaire pour écrire des cas de test vraiment valides
- C) Parce que le programmeur reste fidèle aux données qui font marcher son code ; un regard externe trouve plus de défauts
- D) Pour réduire les coûts, car un testeur indépendant coûte moins cher qu'un développeur expérimenté

**Réponse :** C
**Explication :** Principe 7 et diapo « Tester demande de la créativité » : un programme qui « fonctionne » chez son auteur ne fonctionne souvent pas quand quelqu'un d'autre l'essaie.

---

## Q30 — Activités de test avant le codage
Pourquoi faut-il réaliser des activités de test **tôt** dans le cycle de vie ?

- A) Parce que les tests faits tôt sont plus rapides à exécuter et ne demandent aucune préparation
- B) Pour raccourcir le délai de livraison, assurer la qualité et éviter la pression des tests de fin de projet
- C) Parce qu'on peut alors tester sans code, ce qui élimine le besoin de faire des tests dynamiques plus tard dans le projet
- D) Pour éliminer le besoin de tests de régression lorsque le code sera modifié en maintenance

**Réponse :** B
**Explication :** Le test consomme beaucoup de temps et doit être planifié. Faire les activités d'assurance qualité (incluant les tests) tôt permet d'identifier tôt les défauts et la faible testabilité des spécifications.
