# QCM — LOG240 Cours 12 : XP, TDD et réusinage (refactoring)

> **Instructions pour l'animateur (Gemini) :**
> Tu es mon animateur de quiz pour préparer l'examen final de LOG240 (Tests et maintenance).
> 1. Pose-moi **une seule question à la fois**, avec ses choix de réponse. **Ne révèle jamais la réponse ni l'explication avant que j'aie répondu.**
> 2. Quand je réponds, dis-moi si c'est correct, donne la bonne réponse et explique **pourquoi** (en t'appuyant sur l'explication fournie, et en expliquant aussi pourquoi les autres choix sont faux).
> 3. Garde le compte de mon score (ex. : « Score : 7/10 »).
> 4. Si je me trompe, note la question et, à la fin, **repose-moi les questions ratées** (dans un ordre différent).
> 5. Mélange l'ordre des questions. À la fin, donne-moi un bilan : score final, notions à retravailler.
> 6. Si je dis « indice », donne un indice sans révéler la réponse.

**Objectifs d'examen couverts :** 22 (concepts de haut niveau du réusinage), 23 (XP et TDD à très haut niveau).

---

## Q1 — Quand utiliser XP ?
Dans quel contexte XP est-il le plus approprié ?

- A) Exigences floues qui changent souvent
- B) Projets de 200 développeurs sur 5 ans
- C) Systèmes à sécurité critique certifiés
- D) Exigences stables et très détaillées dès le départ

**Réponse :** A
**Explication :** XP vise à « embrasser le changement ». Les conditions gagnantes sont une petite équipe (2 à 12 personnes) et des projets de 3 à 9 mois (environ 12 itérations d'une à trois semaines).

---

## Q2 — Valeurs XP
Laquelle de ces valeurs **ne fait pas partie** des valeurs XP présentées dans le cours ?

- A) Simplicité
- B) Documentation
- C) Feedback (rétroaction)
- D) Courage

**Réponse :** B
**Explication :** Les 5 valeurs XP sont : **Communication, Simplicité, Feedback, Respect, Courage**.

---

## Q3 — Variables clés
Quelles sont les 4 variables clés du développement logiciel selon XP ?

- A) Temps, Tests, Défauts, Documents
- B) Coût, Temps, Qualité, Portée
- C) Qualité, Sécurité, Performance, Fiabilité
- D) Coût, Langage, Équipe, Outil

**Réponse :** B
**Explication :** Coût, Temps, Qualité, Portée. En général, on ajuste la **portée** plutôt que de sacrifier la qualité.

---

## Q4 — YAGNI
Que signifie le principe XP « YAGNI » ?

- A) You Ask, Get, Negotiate, Implement : le cycle de gestion des exigences avec le client
- B) Your Application Generates No Issues : viser zéro défaut dès la première livraison
- C) You Aren't Going to Need It : ne pas ajouter de fonctionnalité avant d'en avoir besoin
- D) You Always Get New Ideas : accueillir toutes les idées du client à chaque itération

**Réponse :** C
**Explication :** Ce principe est lié à la pratique « No functionality is added early » et à la théorie des options : attendre a une **valeur** (l'option d'attendre d'avoir plus d'information).

---

## Q5 — Options d'affaires
Selon le cours, XP cherche à maximiser nos options. Laquelle **n'est pas** une option citée ?

- A) Option d'abandonner le projet
- B) Option de figer les exigences
- C) Option de reporter une décision
- D) Option de changer de direction

**Réponse :** B
**Explication :** Les 4 options sont : abandonner, changer de direction, remettre une décision à plus tard et élargir la portée du système.

---

## Q6 — Courbe du coût des changements
Que prétend XP au sujet de la courbe du coût des changements ?

- A) Le coût d'un changement croît exponentiellement avec le temps, quelles que soient les pratiques
- B) Avec tests automatisés, réusinage et conception simple, la courbe peut s'aplatir
- C) Le coût diminue avec le temps, car l'équipe connaît de mieux en mieux le code
- D) Le coût est le plus élevé au début, car l'architecture n'est pas encore stabilisée

**Réponse :** B
**Explication :** La courbe « traditionnelle » est exponentielle. Si la courbe est plate, la valeur de l'option d'attendre augmente, ce qui justifie YAGNI.

---

## Q7 — Pratiques de tests XP
Quelle pratique **fait partie** des règles de tests XP ?

- A) Les tests unitaires sont optionnels
- B) Le code peut être livré même s'il échoue à des tests unitaires
- C) Les tests d'acceptation sont exécutés une seule fois, à la fin
- D) Quand un bug est trouvé, des tests sont créés

**Réponse :** D
**Explication :** Règles XP pour les tests : tout le code doit avoir des tests unitaires ; tout le code doit passer tous les tests unitaires avant d'être livré ; quand un bug est trouvé, des tests sont créés ; les tests d'acceptation sont exécutés souvent et le score est publié.

---

## Q8 — Taux de réussite
Dans la stratégie de tests XP, quels taux de réussite sont attendus ?

- A) Tests programmeurs : % négocié avec le client ; tests d'acceptation : 100 %
- B) Aucun seuil fixe : l'équipe décide à chaque itération selon le temps restant
- C) Tests programmeurs et tests d'acceptation : 100 % obligatoire avant chaque livraison au client
- D) Tests programmeurs : 100 % ; tests d'acceptation : % élevé négocié avec le client

**Réponse :** D
**Explication :** Les tests programmeurs sont écrits méthode par méthode, **toujours avant de coder la méthode**, et doivent passer à 100 %. Les tests d'acceptation sont des tests fonctionnels de haut niveau, basés sur les *user stories*.

---

## Q9 — Pratiques de codage XP
Laquelle de ces pratiques est une pratique de **codage** XP ?

- A) Le client est disponible seulement à la fin
- B) Chaque développeur est propriétaire exclusif de son code
- C) On intègre une fois par mois
- D) Tout le code de production est programmé en paires

**Réponse :** D
**Explication :** Autres pratiques de codage : le client est toujours disponible, on respecte des standards de code, on code le test unitaire en premier, une seule paire intègre à la fois, on intègre souvent et on pratique la **propriété collective** du code.

---

## Q10 — Activités XP
Quelles sont les 5 activités XP ?

- A) Spécification, Validation, Vérification, Maintenance, Retrait
- B) Analyse, Conception, Codage, Tests, Déploiement
- C) Rouge, Vert, Réusiner, Intégrer, Livrer
- D) Planification, Management, Conception, Programmation, Tests

**Réponse :** D
**Explication :** Chaque activité a ses règles et pratiques (ex. : planification avec *user stories*, petites livraisons fréquentes et itérations ; management avec un espace ouvert, un rythme soutenable, un *stand-up meeting* et la mesure de la vélocité).

---

## Q11 — TDD : but et règles
Quelles sont les deux règles du TDD (Test Driven Development) ?

- A) Écrire du code seulement si un test automatisé échoue ; éliminer la duplication
- B) Tester seulement à la fin de l'itération ; corriger les défauts trouvés
- C) Programmer en paires ; intégrer le code dans la branche principale plusieurs fois par jour
- D) Écrire tout le code d'abord, puis les tests ; documenter chaque méthode

**Réponse :** A
**Explication :** Le but du TDD est « du code propre qui fonctionne » (*clean code that works*).

---

## Q12 — Cycle TDD
Quel est l'ordre du cycle TDD ?

- A) Rouge → Vert → Réusiner
- B) Vert → Rouge → Réusiner
- C) Rouge → Réusiner → Vert
- D) Réusiner → Rouge → Vert

**Réponse :** A
**Explication :** **Rouge** : écrire un petit test qui échoue. **Vert** : faire passer le test le plus vite possible, « en commettant tout péché requis ». **Réusiner** : éliminer la duplication dans le code et les données.

---

## Q13 — Étape « vert »
À l'étape **verte** du TDD, le développeur :

- A) Fait passer le test au plus vite, même avec du code imparfait (« tout péché permis »)
- B) Écrit plusieurs autres tests qui échouent avant de toucher au code de production, pour couvrir tous les cas
- C) Écrit le code le plus élégant possible dès le départ, pour éviter de réusiner
- D) Supprime la duplication et renomme les méthodes, sans ajouter de fonctionnalité

**Réponse :** A
**Explication :** La qualité du code est rétablie à l'étape **réusiner**, protégée par les tests qui passent.

---

## Q14 — Définition du réusinage
Qu'est-ce que le réusinage (*refactoring*) ?

- A) Améliorer la structure interne du code sans changer son comportement observable
- B) Corriger des bugs en restructurant les méthodes qui contiennent les défauts
- C) Ajouter de nouvelles fonctionnalités en réorganisant le code existant
- D) Réécrire entièrement le système dans un langage plus moderne et plus lisible

**Réponse :** A
**Explication :** Le réusinage améliore la conception (maintenabilité) sans modifier la fonctionnalité. Corriger un bug ou ajouter une fonctionnalité change le comportement, donc ce n'est **pas** du réusinage.

---

## Q15 — Prérequis du réusinage
Qu'est-ce qui est indispensable pour réusiner en toute sécurité ?

- A) Un diagramme UML complet et à jour de la conception actuelle du système
- B) Un outil d'analyse statique qui garantit mathématiquement que le comportement ne change pas
- C) L'approbation du client avant chaque modification de la structure du code
- D) Des tests automatisés qui passent, réexécutés après chaque petite transformation

**Réponse :** D
**Explication :** Les tests sont le **filet de sécurité**. Les étapes sont : s'assurer que les tests passent, appliquer **une petite transformation** à la fois, réexécuter les tests, puis répéter. C'est un lien direct avec les tests de **régression**.

---

## Q16 — Exemples de réusinages
Lequel de ces changements est un réusinage ?

- A) Ajouter un champ « courriel » au formulaire d'inscription et le valider côté serveur
- B) Corriger la formule de calcul des taxes, qui donnait un montant erroné pour le Québec
- C) Extraire un bloc de code dupliqué dans une nouvelle méthode et l'appeler aux deux endroits
- D) Ajouter un nouveau rapport mensuel des ventes, en réutilisant le code d'un rapport existant

**Réponse :** C
**Explication :** *Extract Method*, *Rename Method/Variable*, *Move Method* et *Replace Magic Number with Constant* sont des réusinages classiques (catalogue de Martin Fowler, refactoring.com). B et D ajoutent une fonctionnalité, et C corrige un défaut : ils changent tous le comportement.

---

## Q17 — Réusinage dans XP
Dans XP, quand faut-il réusiner ?

- A) Seulement quand le client le demande et accepte d'en payer le coût
- B) Jamais pendant une itération, pour ne pas ralentir la livraison
- C) Partout et chaque fois que c'est possible (« whenever and wherever »)
- D) Seulement à la fin du projet, quand toutes les fonctionnalités sont faites

**Réponse :** C
**Explication :** C'est une règle de **conception** XP, avec la simplicité, la métaphore du système, les cartes CRC et les *spike solutions* pour réduire le risque.

---

## Q18 — Pourquoi réusiner ?
Quel est le principal bénéfice du réusinage en maintenance ?

- A) Il augmente la performance du système en optimisant les algorithmes
- B) Il réduit la dégradation et la dette technique, et rend le code plus facile à modifier
- C) Il élimine le besoin de documentation, car le code devient auto-explicatif
- D) Il remplace les tests de régression, puisque le comportement externe du code ne change pas

**Réponse :** B
**Explication :** « Système qui se dégrade » est un des risques cités au début du cours. Le réusinage continu combat cette dégradation et aide à aplatir la courbe du coût des changements.

---

## Q19 — Feedback
Pourquoi XP insiste-t-il sur le feedback rapide à diverses échelles (secondes, minutes, jours, semaines, mois) ?

- A) Pour remplacer la programmation en paires, jugée trop coûteuse par le client
- B) Parce que le contrat XP prévoit que le client paie l'équipe à chaque cycle de feedback complété
- C) Pour détecter tôt les problèmes et ajuster la direction (tests, intégration continue, stand-up)
- D) Pour produire plus de rapports d'avancement destinés à la direction du projet

**Réponse :** C
**Explication :** Le **feedback rapide** est le principe XP n° 1. On y trouve aussi : supposer la simplicité, le changement incrémental, accommoder le changement, le travail de qualité, etc.

---

## Q20 — XP et tests en premier
Dans XP, à quel moment le test unitaire d'une méthode est-il écrit ?

- A) Seulement si la méthode est complexe
- B) Pendant les tests d'acceptation
- C) Avant de coder la méthode, toujours
- D) Après avoir codé la méthode

**Réponse :** C
**Explication :** C'est la règle « Code the unit test first », qui est au cœur du TDD.
