# QCM — LOG240 Cours 10 : Niveaux de tests

> **Instructions pour l'animateur (Gemini) :**
> Tu es mon animateur de quiz pour préparer l'examen final de LOG240 (Tests et maintenance).
> 1. Pose-moi **une seule question à la fois**, avec ses choix de réponse. **Ne révèle jamais la réponse ni l'explication avant que j'aie répondu.**
> 2. Quand je réponds, dis-moi si c'est correct, donne la bonne réponse et explique **pourquoi** (en t'appuyant sur l'explication fournie, et en expliquant aussi pourquoi les autres choix sont faux).
> 3. Garde le compte de mon score (ex. : « Score : 7/10 »).
> 4. Si je me trompe, note la question et, à la fin, **repose-moi les questions ratées** (dans un ordre différent).
> 5. Mélange l'ordre des questions. À la fin, donne-moi un bilan : score final, notions à retravailler.
> 6. Si je dis « indice », donne un indice sans révéler la réponse.

**Objectifs d'examen couverts :** 8 (défauts révélés à chaque niveau), 9 (unité procédurale vs OO), 10 (préoccupations des tests unitaires OO), 11 (intégration procédurale vs OO).

---

## Q1 — Pourquoi des niveaux de tests ?
Pourquoi divise-t-on les tests en niveaux (unitaire, intégration, système, acceptation) ?

- A) Pour pouvoir exécuter tous les niveaux en parallèle et éviter ainsi les tests de régression
- B) Pour gérer la complexité : chaque niveau a ses objectifs et révèle des types de défauts différents
- C) Parce que la boîte blanche ne s'applique qu'au système et la boîte noire qu'au niveau unitaire
- D) Pour multiplier les livrables de test exigés par la norme IEEE 829 à chaque niveau

**Réponse :** B
**Explication :** Chaque niveau se concentre sur un niveau d'abstraction particulier, a ses propres objectifs, utilise ses propres artefacts comme base de conception et révèle des types de défauts différents.

---

## Q2 — Unité en procédural
Dans un contexte **procédural**, qu'est-ce qu'une unité ?

- A) Une classe, avec l'ensemble de ses attributs et de ses méthodes
- B) Un sous-système regroupant plusieurs fichiers qui collaborent
- C) Un cluster de modules qui réalisent ensemble une fonctionnalité complète et qui sont compilés ensemble
- D) Une fonction ou procédure : le plus petit composant testable, compilable séparément

**Réponse :** D
**Explication :** Caractéristiques d'une unité procédurale : une seule fonction cohésive, compilable séparément, une tâche dans l'organigramme des tâches (WBS), et du code qui tient sur une seule page.

---

## Q3 — Unité en OO
Dans un contexte **orienté objet**, qu'est-ce qu'une unité ?

- A) Toujours une classe, car une méthode n'est jamais testable seule, en dehors de son objet
- B) Un cluster de classes qui collaborent pour une fonctionnalité
- C) Toujours une méthode, comme une fonction en procédural
- D) Une méthode ou une classe : c'est un compromis entre complétude et coût

**Réponse :** D
**Explication :** Décision n° 1 des tests unitaires OO : unité = méthode ou unité = classe. Les deux choix ont des avantages et des inconvénients.

---

## Q4 — Unité = méthode
Quel est le principal **inconvénient** de choisir « unité = méthode » en OO ?

- A) Il faut coder beaucoup de stubs pour les autres méthodes, surtout si la classe en a beaucoup
- B) On ne peut plus utiliser de cadriciel comme JUnit, qui exige une classe complète comme unité
- C) On ne peut plus détecter les défauts liés à l'héritage ni au polymorphisme de la classe
- D) La couverture des énoncés devient faible, car chaque méthode est trop courte pour être mesurée

**Réponse :** A
**Explication :** Avec unité = méthode, on obtient une bonne couverture et une forte probabilité que chaque méthode soit correcte, mais il faut beaucoup de stubs pour les autres méthodes. Plus la classe a de méthodes, pire est le problème.

---

## Q5 — Unité = classe
Quel est un **avantage** de choisir « unité = classe » ?

- A) Les autres méthodes sont utilisées directement, et on peut révéler des défauts d'encapsulation, d'héritage…
- B) On n'a jamais besoin de harnais de tests, puisque la classe contient tout ce qu'il faut pour s'exécuter
- C) On n'a plus besoin de séquences de tests, puisque chaque méthode est appelée une seule fois
- D) Chaque méthode est testée plus complètement, isolée du reste de la classe par des stubs

**Réponse :** A
**Explication :** L'inconvénient d'unité = classe : le test des méthodes individuelles est moins « complet ».

---

## Q6 — Tester une classe adéquatement
Pour tester adéquatement une classe (unité = classe), une des écoles de pensée propose de :

- A) Tester le constructeur seul, car c'est lui qui établit l'état initial de toute la classe
- B) Sélectionner soigneusement des séquences d'invocation (ex. pile : create, push, push, full, pop…)
- C) Tester chaque méthode publique isolément, une seule fois, sans tenir compte de l'état
- D) Tester toutes les séquences possibles d'appels de méthodes, dans tous les ordres, pour garantir l'exhaustivité

**Réponse :** B
**Explication :** Tester toutes les séquences possibles n'est habituellement pas faisable. Un bon compromis : tester individuellement les méthodes critiques, puis tester la classe avec des séquences.

---

## Q7 — Observation de l'état
Préoccupation n° 2 des tests unitaires OO : en plus de la valeur retournée, il faut vérifier :

- A) Le temps d'exécution de chaque méthode appelée
- B) L'état de l'objet et les transitions entre les états
- C) Le respect des conventions de nommage des attributs
- D) Le nombre de lignes couvertes par chaque méthode

**Réponse :** B
**Explication :** On augmente les séquences de tests avec des appels qui vérifient l'état (ex. : `show_top`, `empty`, `full`). Si ces méthodes d'accès n'existent pas, il faut les ajouter à la classe. On teste aussi les cas limites : push sur une pile pleine, pop sur une pile vide.

---

## Q8 — Re-tester en présence d'héritage
Une classe **parent** est modifiée (son interface ne change pas). Que faut-il faire ?

- A) Re-tester la classe parent et toutes ses classes enfants
- B) Re-tester seulement la classe parent, car les enfants n'ont pas été modifiés
- C) Rien, puisque l'interface publique de la classe parent n'a pas changé
- D) Re-tester uniquement les méthodes modifiées dans la classe parent

**Réponse :** A
**Explication :** Il faut re-tester une classe et toutes les classes qui en dépendent chaque fois que son **implémentation** change, même si son interface ne change pas. Si une classe enfant est ajoutée ou modifiée, il faut re-tester les méthodes héritées dans leur nouveau contexte.

---

## Q9 — Redéfinition (overriding)
Une méthode est réimplémentée (*overriding*) dans une classe enfant. Que faut-il faire ?

- A) Réutiliser tels quels les tests de la classe parent, qui restent suffisants
- B) Ne pas la tester, puisque la méthode du parent est déjà testée
- C) La tester seulement en boîte noire, car son interface est héritée
- D) La re-tester, et probablement concevoir de nouveaux cas de tests

**Réponse :** D
**Explication :** Selon le cours : non seulement il faut la tester à nouveau, mais il est même probable que de nouveaux cas de tests doivent être conçus.

---

## Q10 — Harnais de tests
Un harnais de tests est composé de :

- A) Pilotes (drivers) et substituts (stubs)
- B) Cas de tests et rapports de tests
- C) Oracle de test et journal de tests (LTL)
- D) Code source et compilateur de test

**Réponse :** A
**Explication :** Harnais = drivers + stubs. Ils demandent des ressources pour être implémentés et testés. Des frameworks comme JUnit, Mockito, EasyMock ou jMock peuvent aider.

---

## Q11 — État de l'art vs état de la pratique
Lequel de ces énoncés décrit l'**état de l'art** des tests unitaires (et non l'état de la pratique) ?

- A) Le développeur teste lui-même son code, informellement, dès que celui-ci compile sans erreur
- B) Les tests sont faits sans plan écrit et aucun résultat n'est sauvegardé après leur exécution
- C) Tests planifiés et publics, faits par une personne indépendante ; résultats et défauts sauvegardés
- D) Les revues de code sont informelles et aucune trace n'est conservée dans l'historique de l'unité

**Réponse :** C
**Explication :** Les autres choix décrivent l'état de la **pratique**, trop fréquent. Idéalement, l'unité est aussi **revue (inspectée)** avant les tests unitaires.

---

## Q12 — Défauts révélés au niveau unitaire
Quels types de défauts sont principalement révélés par les **tests unitaires** ?

- A) Défauts d'interface entre modules : paramètres mal passés, hypothèses incorrectes
- B) Écarts entre le comportement du logiciel et les besoins réels du client
- C) Problèmes de performance et de charge du système complet en production
- D) Défauts algorithmiques, de logique, de données et d'initialisation dans une unité

**Réponse :** D
**Explication :** Le test unitaire vise le comportement de modules simples. Il utilise surtout la boîte blanche, mais la boîte noire est aussi importante. A correspond à l'intégration, C au système et D à l'acceptation.

---

## Q13 — Défauts révélés à l'intégration
Des composants bien testés unitairement peuvent quand même échouer à l'intégration à cause de :

- A) Mauvaise utilisation des interfaces, hypothèses erronées sur les modules reliés, ou drivers/stubs trop simples
- B) Un manque de commentaires dans le code, qui empêche les intégrateurs de comprendre les modules reçus
- C) Un mauvais choix de langage de programmation, incompatible avec le compilateur des autres modules
- D) Le fait que les tests unitaires ont été faits en boîte noire, sur la spécification, plutôt qu'en boîte blanche sur le code

**Réponse :** A
**Explication :** Le but de l'intégration est de détecter les défauts aux **interfaces** : paramètres de mauvais type ou dans le mauvais ordre, mauvaise sémantique des paramètres, valeur de retour mal interprétée, etc.

---

## Q14 — Big Bang
Quel est le principal problème de l'intégration **Big Bang** ?

- A) Elle demande d'écrire beaucoup de stubs, un pour chaque module de bas niveau
- B) La cause d'une défaillance est difficile à isoler, et il faut attendre tous les composants
- C) Elle demande d'écrire beaucoup de drivers, un pour chaque module de haut niveau
- D) Elle commence trop tôt dans le projet, avant même que les modules aient passé leurs tests unitaires

**Réponse :** B
**Explication :** Tous les composants sont assemblés d'un coup. C'est acceptable pour de petits systèmes bien structurés ou si on fait confiance aux composants, mais ce n'est **pas recommandé en général**.

---

## Q15 — Intégration descendante
L'intégration **descendante** (top-down) nécessite :

- A) Ni stubs ni drivers, car tous les modules sont intégrés ensemble
- B) Des drivers et des stubs à chaque niveau de l'arbre d'appels
- C) Des drivers, mais pas de stubs (on part des feuilles de l'arbre)
- D) Des stubs, mais pas de drivers (on part du haut de l'arbre)

**Réponse :** D
**Explication :** On commence par le module de plus haut niveau (A) et on simule les modules inférieurs pas encore testés avec des stubs. Elle peut se faire en largeur ou en profondeur d'abord.

---

## Q16 — Descendante : avantages et inconvénients
Quel est un **inconvénient** de l'intégration descendante ?

- A) Les problèmes de performance du bas niveau apparaissent tard, et les nombreux stubs sont complexes
- B) La fonctionnalité principale et l'interface usager sont validées très tard dans le projet
- C) Les modules utilitaires de bas niveau doivent obligatoirement être testés et intégrés en premier
- D) Elle nécessite d'écrire beaucoup de drivers pour simuler les modules de haut niveau du système

**Réponse :** A
**Explication :** Avantages : zone suspecte limitée, début tôt, validation tôt de la fonctionnalité principale, développement en parallèle. Inconvénients : problèmes de performance détectés tard, beaucoup de stubs, approche inadéquate si les spécifications des niveaux inférieurs sont instables.

---

## Q17 — Intégration ascendante
Quel est un **inconvénient** de l'intégration **ascendante** (bottom-up) ?

- A) Les tests ne peuvent pas commencer avant que le module principal soit entièrement codé et compilé
- B) Elle nécessite d'écrire beaucoup de stubs pour simuler tous les modules de bas niveau
- C) Les anomalies d'interface sont difficiles à isoler, car tous les modules de toutes les couches sont intégrés en même temps
- D) Les composants de haut niveau (ex. : interface usager) sont testés en dernier, donc leurs défauts sont trouvés tard

**Réponse :** D
**Explication :** L'ascendante a besoin de **drivers** mais pas de stubs. Elle isole bien les anomalies, valide tôt les composants critiques en performance et est favorable quand il y a beaucoup de routines utilitaires de bas niveau.

---

## Q18 — Sandwich
Dans l'intégration **sandwich** :

- A) On choisit une couche cible ; on descend dans les couches du haut et on monte dans celles du bas
- B) On intègre toutes les couches d'un coup, puis on isole les défaillances en retirant une couche à la fois
- C) On alterne une itération ascendante et une itération descendante sur tout le système
- D) On applique l'approche descendante partout, mais avec des drivers au lieu des stubs

**Réponse :** A
**Explication :** Avantages : les utilitaires sont testés dès le départ, et on n'a besoin ni de stubs pour les utilitaires ni de drivers pour les couches supérieures. Inconvénient : les composants de la couche cible peuvent ne pas être testés minutieusement (d'où le « sandwich modifié »).

---

## Q19 — Critères de couverture d'intégration
Quel est un critère de couverture pertinent pour l'intégration procédurale ?

- A) Toutes les classes d'équivalence de sortie du module principal
- B) Chaque module est appelé au moins une fois, et par chacun de ses appelants
- C) Toutes les combinaisons de conditions des décisions de chaque module
- D) Atteindre 100 % des énoncés de chaque module, une fois les modules intégrés

**Réponse :** B
**Explication :** Critères de flux de contrôle pour l'intégration : tous les nœuds (modules) couverts, tous les appels (liens du graphe) couverts, tous les chemins (séquences descendantes d'appels) couverts.

---

## Q20 — Intégration procédurale vs OO
Quelle est une différence principale entre l'intégration procédurale et l'intégration OO ?

- A) En procédural, on intègre un cluster de modules à la fois ; en OO, on intègre une seule classe à la fois
- B) Il n'y a aucune différence : dans les deux cas, on suit l'arbre d'appels de haut en bas
- C) En procédural, on intègre un module à la fois ; en OO, plutôt un groupe (cluster) de classes à la fois
- D) En OO, on n'a pas besoin de tests d'intégration, car les tests unitaires des classes suffisent

**Réponse :** C
**Explication :** En procédural, on se concentre sur les interfaces (paramètres, valeurs de retour, fichiers, SGBD). En OO, on se concentre sur les **messages échangés entre objets** (comportement **inter**classe plutôt qu'**intra**classe). Le polymorphisme et la liaison dynamique compliquent les choses.

---

## Q21 — Polymorphisme
La classe A envoie un message à la classe D. A a deux sous-classes concrètes (B, C) et D a deux sous-classes concrètes (E, F). Aucune classe n'est abstraite. Combien d'ensembles de tests faut-il pour couvrir toutes les combinaisons d'émetteur et de récepteur ?

- A) 6
- B) 1
- C) 9
- D) 3

**Réponse :** C
**Explication :** L'émetteur peut être A, B ou C (3 possibilités) et le récepteur D, E ou F (3 possibilités), soit 3 × 3 = **9**. Si le message a un paramètre X avec lui-même 3 types possibles (X, Y, Z), on obtient 3 × 3 × 3 = **27**.

---

## Q22 — Choix des clusters
Selon le cours, comment peut-on choisir les classes à intégrer en premier en OO ?

- A) Toujours la classe la plus grosse en premier, car c'est elle qui contient le plus de défauts potentiels et de dépendances
- B) Au hasard, puisque l'ordre d'intégration n'a pas d'influence sur les défauts trouvés en OO
- C) Des grappes qui coopèrent pour une fonctionnalité simple, ou des classes isolées puis la couche qui les utilise
- D) Toujours la classe qui contient main en premier, puis en suivant l'arbre d'héritage vers le bas

**Réponse :** C
**Explication :** Ce sont les deux alternatives du cours. Une architecture en couches bien utilisée peut aider.

---

## Q23 — Niveaux d'intégration OO
Lequel des éléments suivants **n'est pas** un niveau d'intégration OO cité dans le cours ?

- A) Intégration de classes par contenance (cluster)
- B) Intégration des lignes de code dans une instruction
- C) Intégration de classes par héritage (cluster)
- D) Intégration des membres (attributs, méthodes) dans une seule classe

**Réponse :** B
**Explication :** Les niveaux cités sont : membres dans une classe, classes par héritage, classes par contenance, classes ou clusters associés pour former un sous-système, puis sous-systèmes dans une application.

---

## Q24 — Tests de marges (stress)
Quel est le but des **tests de marges** (stress testing) ?

- A) Vérifier que l'installation fonctionne sur toutes les plateformes du client
- B) Trouver le point de rupture : la charge qui fait « planter » le système
- C) Vérifier que le temps de réponse respecte les exigences sous charge normale
- D) Vérifier la convivialité de l'interface pour des utilisateurs débutants

**Réponse :** B
**Explication :** Un système « stressé » fonctionne avec ses ressources allouées au maximum. Ces tests trouvent des défauts que les autres tests ne trouvent pas : manque prématuré de ressources, interblocage (*deadlock*), concurrence critique (*race condition*). On recommande de les faire aussi tôt que possible (en intégration et en unitaire).

---

## Q25 — Tests de reprise
Les **tests de reprise** (recovery testing) vérifient :

- A) La capacité de l'application à être désinstallée puis réinstallée sur une nouvelle configuration matérielle sans perte de données
- B) Le temps de réponse du système lorsque la charge dépasse la capacité prévue au départ
- C) Le comportement après une perte de ressources : redémarrage au point de reprise, bascule vers un réplica
- D) La résistance du système aux intrusions et aux accès non autorisés à ses données

**Réponse :** C
**Explication :** On analyse les transactions pour détecter des pertes, des fusions, des transactions incorrectes ou une duplication inutile.

---

## Q26 — Tests de configuration
Quel est le but des **tests de configuration** ?

- A) Vérifier que les mots de passe et les droits d'accès sont bien configurés pour chaque type d'usager du système
- B) Évaluer la performance après une reconfiguration et vérifier que les composants interchangeables le sont
- C) Vérifier le comportement du système quand une ressource tombe en panne et qu'il doit redémarrer
- D) Mesurer la couverture des énoncés obtenue avec chaque fichier de configuration du système

**Réponse :** B
**Explication :** Tests suggérés : permuter les composants interchangeables, induire une défaillance dans chaque composant, puis induire de multiples défaillances.

---

## Q27 — Tests de performance
Une exigence de performance, pour être testable au niveau système, doit être :

- A) Validée par le développeur
- B) Vague
- C) Écrite en UML
- D) Quantifiée

**Réponse :** D
**Explication :** Le but des tests de performance est de valider que les fonctions respectent les exigences de performance **spécifiées et quantifiées**.

---

## Q28 — Tests système fonctionnels
Lors des tests système « fonctionnels » (boîte noire), lequel de ces énoncés est attendu ?

- A) On ne teste que les entrées valides, les invalides relevant des tests unitaires
- B) Les entrées invalides doivent provoquer un arrêt contrôlé du système pour protéger les données
- C) Les entrées invalides doivent être rejetées, mais le système doit rester disponible
- D) On teste les entrées, mais pas les transitions d'états, réservées à la boîte blanche

**Réponse :** C
**Explication :** Toutes les classes valides doivent être acceptées, les invalides rejetées (le système reste disponible), et toutes les classes de sortie, tous les états, toutes les transitions et toutes les fonctions doivent être exercés.

---

## Q29 — Régression
Les tests de (non-)régression :

- A) Sont faits uniquement par le client, pour vérifier que les anciens défauts ne reviennent pas
- B) Sont un niveau de test à part, situé entre les tests d'intégration et les tests système
- C) Ne sont pas un niveau : on réexécute des tests après une modification, à tous les niveaux
- D) Se font uniquement au niveau acceptation, lorsque le client reçoit une nouvelle version

**Réponse :** C
**Explication :** La régression s'applique à tous les niveaux (unitaire, intégration, système...).

---

## Q30 — Alpha / bêta / acceptation
Pour un logiciel « de masse », comment se déroulent les tests avec les usagers ?

- A) Tests bêta chez un groupe de clients d'abord, puis tests alpha dans l'organisation de développement
- B) Aucun test avec les usagers : les tests système de l'équipe de développement suffisent
- C) Tests alpha chez le développeur (ses employés), puis tests bêta chez un petit groupe de vrais clients
- D) Tests d'acceptation par un client unique, dans son environnement, condition du paiement final

**Réponse :** C
**Explication :** Pour un **client unique**, on fait des tests d'**acceptation** basés sur les exigences et le manuel d'utilisation ; ils sont souvent la condition du paiement final, avec des tests d'installation au besoin. Pour un logiciel **de masse**, on fait des tests **alpha** puis **bêta**. Tous les problèmes signalés en bêta ne sont pas forcément corrigés tout de suite.

---

## Q31 — Défauts révélés au niveau acceptation
Quels défauts le test d'acceptation est-il le mieux placé pour révéler ?

- A) Des paramètres passés dans le mauvais ordre entre deux modules qui communiquent
- B) Des défauts d'initialisation de variables, détectés par l'analyse du flux de données du code
- C) Des erreurs d'algorithme et de logique de contrôle dans une fonction particulière
- D) Des écarts entre le système et les besoins réels de l'utilisateur, en conditions réelles

**Réponse :** D
**Explication :** Aux niveaux alpha, bêta et acceptation, les usagers participent activement. On vérifie le fonctionnement dans l'environnement de production, avec de « vrais » usagers et une journée normale de travail.

---

## Q32 — Quand intégrer une unité ?
Quand une unité est-elle prête à être intégrée au reste du système ?

- A) Lorsqu'elle passe tous ses tests unitaires (sauf risque assumé)
- B) Après que le client a approuvé ses tests d'acceptation
- C) Dès qu'elle compile sans erreur et que le développeur l'a essayée
- D) Quand sa couverture des conditions multiples atteint 100 %

**Réponse :** A
**Explication :** Pour commencer l'exécution des tests unitaires, il faut que l'unité soit prête, que les cas de tests soient conçus (et idéalement revus) et que le harnais soit disponible.
