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

## Q1 — Quand utiliser XP ? (mise en situation)
Lequel de ces projets est le **meilleur candidat** pour XP, selon le cours ?

- A) Un progiciel de 18 mois, 30 développeurs sur 3 continents, exigences plutôt stables
- B) Une application de 6 mois, 8 développeurs, dont le client découvre ses besoins au fil des démos
- C) Un logiciel de centrale nucléaire de 4 ans, 80 développeurs, exigences figées par contrat
- D) Une migration de 2 semaines par un seul développeur, avec des exigences entièrement connues

**Réponse :** B
**Explication :** XP vise les projets dont les exigences sont **floues ou changent souvent**, avec une **petite équipe (2 à 12 personnes)** et une durée de **3 à 9 mois** (environ 12 itérations de 1 à 3 semaines). Des succès à 30 personnes existent, mais ils sont « rarissimes ». Des exigences figées ou un projet minuscule n'en tirent pas profit.

---

## Q2 — Théorie des options
Dans l'exemple du cours, ajouter une fonctionnalité coûte 10 $ pour un gain espéré de 15 $, mais ce gain est très incertain. La valeur de l'option « attendre un an avant de décider » est de 7,87 $. Que conclut-on ?

- A) Il faut l'ajouter tout de suite, puisque la valeur nette de 5 $ est positive
- B) Mieux vaut attendre : l'option d'attendre (7,87 $) vaut plus que l'ajout immédiat (5 $ net)
- C) Il ne faut jamais l'ajouter, car un gain aussi incertain ne peut pas être chiffré de façon fiable
- D) C'est indifférent, puisque le coût de 10 $ reste constant dans le temps

**Réponse :** B
**Explication :** C'est la justification économique de **YAGNI** : quand le gain est incertain (volatilité élevée), **garder l'option** de décider plus tard vaut plus que d'agir tout de suite. La valeur nette positive ne suffit pas : il faut la comparer à la valeur de l'option d'attendre.

---

## Q3 — Valeur, principe ou pratique ?
Lequel de ces éléments est une **valeur** XP (et non un principe ou une pratique) ?

- A) Feedback rapide
- B) Intégrer souvent
- C) Voyager léger
- D) Respect

**Réponse :** D
**Explication :** Les 5 **valeurs** : communication, simplicité, feedback, **respect**, courage. « Feedback rapide » et « voyager léger » sont des **principes** (piège : *feedback* est une valeur, mais *feedback rapide* est un principe). « Intégrer souvent » est une **pratique** de codage.

---

## Q4 — Principes XP
Lequel de ces éléments **n'est pas** un principe XP présenté dans le cours ?

- A) Petit investissement initial
- B) Supposer la simplicité
- C) Grande conception initiale
- D) Accommoder le changement

**Réponse :** C
**Explication :** Les 9 principes : feedback rapide, supposer la simplicité, changement incrémental, accommoder le changement, travail de qualité, **petit investissement initial**, expérimentation, communications ouvertes et honnêtes, voyager léger. Une grande conception initiale va à l'encontre de XP.

---

## Q5 — Catégories de pratiques
Selon le cours, « utiliser des cartes CRC » et « créer des *spike solutions* pour réduire le risque » sont des pratiques de quelle catégorie ?

- A) Conception
- B) Planification
- C) Management
- D) Codage

**Réponse :** A
**Explication :** Pratiques de **conception** : simplicité, métaphore du système, cartes CRC, *spike solutions*, aucune fonctionnalité ajoutée d'avance, réusiner partout et toujours. La planification regroupe les *user stories*, les livraisons et les itérations. Le management regroupe l'espace ouvert, le rythme soutenable, le *stand-up* et la vélocité.

---

## Q6 — Pratique de management
Laquelle de ces pratiques relève du **management** dans XP ?

- A) Choisir une métaphore du système
- B) Mesurer la vélocité du projet
- C) Écrire des *user stories*
- D) Coder le test unitaire d'abord

**Réponse :** B
**Explication :** Management : espace de travail ouvert, **rythme soutenable**, *stand-up* quotidien, **vélocité mesurée**, faire tourner les gens, « réparer XP quand il brise ». Les *user stories* relèvent de la planification, la métaphore de la conception, et le test d'abord du codage.

---

## Q7 — Pratiques de codage
Parmi ces règles, lesquelles sont des pratiques de **codage** XP ?
I. Le client est toujours disponible.
II. Une seule paire intègre du code à la fois.
III. Une réunion debout commence chaque journée.
IV. La propriété du code est collective.

- A) I et IV seulement
- B) I, II, III et IV
- C) II, III et IV
- D) I, II et IV

**Réponse :** D
**Explication :** Codage : client toujours disponible, standards de code, test unitaire d'abord, tout le code en paires, **une seule paire intègre à la fois**, intégrer souvent, ordinateur dédié à l'intégration, **propriété collective**. Le *stand-up* quotidien est une pratique de **management**.

---

## Q8 — Bogue trouvé (mise en situation)
Un usager signale un bogue dans un projet XP. Selon les règles de test XP, que fait l'équipe en premier ?

- A) Elle retire la fonctionnalité de la version, conformément au principe YAGNI
- B) Elle corrige le code tout de suite, puis relance les tests d'acceptation existants
- C) Elle crée un test qui reproduit le bogue, puis corrige le code jusqu'à ce qu'il passe
- D) Elle note le bogue dans un rapport d'anomalie et attend la prochaine itération

**Réponse :** C
**Explication :** Règle de test XP : « *When a bug is found, tests are created* ». Le test prouve que le bogue existe, puis sert de test de non-régression pour qu'il ne revienne pas.

---

## Q9 — Peut-on livrer ? (mise en situation)
Une équipe XP a 98 % de tests programmeurs qui passent et 92 % de tests d'acceptation qui passent. Le seuil négocié avec le client est de 90 %. Peut-elle livrer ?

- A) Oui : les deux taux dépassent le seuil de 90 % négocié avec le client au début du projet
- B) Non : les tests programmeurs doivent réussir à 100 % avant toute livraison
- C) Oui : seuls les tests d'acceptation comptent pour décider de livrer
- D) Non : les tests d'acceptation doivent eux aussi réussir à 100 %

**Réponse :** B
**Explication :** Tests **programmeurs : 100 %**, sans exception (« *All code must pass all unit tests before it can be released* »). Seuls les tests **d'acceptation** ont un seuil élevé **négocié avec le client**. Ici, 92 % d'acceptation serait correct, mais 98 % en tests programmeurs bloque la livraison.

---

## Q10 — Tests d'acceptation XP
Dans XP, sur quoi les tests d'acceptation sont-ils basés ?

- A) Sur chaque méthode de chaque classe, et ils sont écrits avant le code de la méthode
- B) Sur le plan de test maître (MTP) rédigé au début du projet
- C) Sur les *user stories* : ce sont des tests fonctionnels de haut niveau
- D) Sur la conception CRC et la métaphore choisie pour le système

**Réponse :** C
**Explication :** Deux types de tests en XP. Les tests **d'acceptation** sont fonctionnels, de haut niveau et basés sur les *stories*. Les tests **programmeurs** se font méthode par méthode, **toujours avant** de coder la méthode. Les tests d'acceptation sont exécutés souvent et leur score est publié.

---

## Q11 — Courbe du coût des changements
XP affirme que, dans certaines circonstances, la courbe du coût des changements s'aplatit. Quelle conséquence en tire-t-on ?

- A) Les tests deviennent inutiles, puisqu'un changement tardif ne coûte presque rien
- B) Reporter une décision devient rentable : l'option d'attendre prend de la valeur
- C) Il faut figer toute l'architecture au début, tant que les changements coûtent peu
- D) On peut ajouter tout de suite toutes les fonctionnalités qui serviront peut-être

**Réponse :** B
**Explication :** Le cours compare la valeur de l'option selon les deux courbes : si un changement tardif coûte peu, **attendre** de mieux connaître le besoin vaut plus. La courbe ne s'aplatit que **grâce** aux tests automatisés, au réusinage et à la conception simple. Les tests restent donc indispensables.

---

## Q12 — Risques du développement (mise en situation)
Un développeur ajoute « au cas où » un module d'export PDF que personne n'a demandé. Quel risque du cours se réalise, et quel principe XP est violé ?

- A) Le « *gold plating* », contraire à YAGNI
- B) Le changement du contexte d'affaires, contraire aux petites livraisons
- C) Le projet annulé, contraire au rythme soutenable
- D) Le roulement de personnel, contraire à la propriété collective

**Réponse :** A
**Explication :** Le *gold plating*, c'est ajouter des fonctionnalités non demandées. C'est un des risques listés dans le cours (avec livraison retardée, projet annulé, système qui se dégrade, trop de défauts, etc.). XP le combat par **YAGNI** et par la pratique « *No functionality is added early* ».

---

## Q13 — Variables clés
Le client fixe le coût, le temps et la qualité. Selon XP, quelle variable clé reste à ajuster ?

- A) La durée des itérations
- B) Le rythme de travail
- C) La portée
- D) La vélocité

**Réponse :** C
**Explication :** Les 4 variables clés : **coût, temps, qualité, portée**. Si trois sont fixées, seule la quatrième peut bouger. En XP, on ajuste habituellement la **portée** (les *stories* livrées). La vélocité est mesurée, pas choisie, et le rythme doit rester soutenable.

---

## Q14 — Cycle TDD (mise en situation)
En TDD, un développeur écrit un test pour `ajouter(2, 3)`. Le test échoue. Il écrit `return 5;` et le test passe. Que doit-il faire ensuite ?

- A) Réusiner pour éliminer la duplication : le 5 codé en dur répète les données du test
- B) Passer au test suivant : le test passe, donc le code est propre et il fonctionne
- C) Supprimer le test, puisqu'il a été satisfait par une simple valeur codée en dur
- D) Écrire la documentation de la méthode avant d'écrire tout autre test

**Réponse :** A
**Explication :** Rouge (un petit test qui échoue) → Vert (le faire passer, « tout péché permis », comme renvoyer une constante) → **Réusiner**, c'est-à-dire éliminer **toute** duplication, de **code** et de **données**. Ici, le 5 duplique les données du test : on le remplace par `a + b`.

---

## Q15 — Règles du TDD
Laquelle de ces actions **viole** une règle du TDD ?

- A) Ajouter une méthode utilitaire « qui servira sûrement » alors qu'aucun test n'échoue
- B) Fusionner deux méthodes presque identiques une fois que tous les tests passent
- C) Écrire un test qui ne compile même pas, parce que la classe n'existe pas encore
- D) Faire passer le test avec du code laid, puis le nettoyer à l'étape suivante

**Réponse :** A
**Explication :** Règle 1 : **produire du nouveau code seulement si un test automatisé échoue**. Règle 2 : éliminer la duplication. Un test qui ne compile pas compte comme un test rouge. Le code laid est permis à l'étape verte, et la fusion de méthodes dupliquées, c'est l'étape de réusinage.

---

## Q16 — But du TDD
Quel est le but du TDD, selon le cours ?

- A) Une documentation toujours à jour
- B) 100 % de couverture des chemins
- C) Zéro défaut à la livraison
- D) Du code propre qui fonctionne

**Réponse :** D
**Explication :** « *Clean code that works* » (Kent Beck). Les tests sont le moyen, pas le but. Le TDD ne garantit ni une couverture complète des chemins ni l'absence de défauts.

---

## Q17 — Est-ce un réusinage ?
Lequel de ces changements **n'est pas** un réusinage ?

- A) Déplacer une méthode vers la classe dont elle utilise surtout les données
- B) Renommer `calc()` en `calculerTaxes()` partout dans le code
- C) Ajouter une validation qui rejette désormais les montants négatifs
- D) Remplacer le nombre 0.15 par une constante nommée `TAUX_TAXE`

**Réponse :** C
**Explication :** Réusiner, c'est modifier la **structure interne** sans changer le **comportement observable**. Rejeter les montants négatifs **change le comportement** : c'est une nouvelle fonctionnalité (ou une correction). Renommer (*Rename Method*), déplacer (*Move Method*) et remplacer un nombre magique par une constante sont des réusinages classiques.

---

## Q18 — Étapes du réusinage
Quelle démarche est correcte pour réusiner ?

- A) Faire toutes les transformations prévues d'un coup, puis écrire des tests pour vérifier le résultat
- B) Ajouter la nouvelle fonctionnalité pendant le réusinage, pour ne tester qu'une seule fois
- C) Désactiver temporairement les tests qui échouent, transformer le code, puis les réactiver
- D) S'assurer que les tests passent, faire une petite transformation, relancer les tests, recommencer

**Réponse :** D
**Explication :** Les tests qui passent sont le **filet de sécurité**. On applique **un réusinage à la fois** (petit pas), puis on relance les tests. Si un test échoue, on sait exactement quelle transformation l'a cassé. Mélanger réusinage et nouvelle fonctionnalité empêche de savoir ce qui a changé le comportement.

---

## Q19 — Test qui échoue après réusinage (mise en situation)
Après avoir extrait une méthode (*Extract Method*), 3 tests qui passaient échouent maintenant. Que faut-il conclure ?

- A) C'est normal : un réusinage modifie toujours un peu le comportement de quelques méthodes internes
- B) Les tests sont désuets : il faut les modifier pour qu'ils correspondent au nouveau code
- C) On continue le réusinage et on corrigera les tests à la fin de l'itération
- D) Le comportement a changé : on annule ou on corrige la transformation avant d'aller plus loin

**Réponse :** D
**Explication :** Un réusinage ne doit **pas** changer le comportement observable. Si des tests qui passaient échouent, la transformation a introduit un défaut. On revient à l'état précédent (petit pas, donc facile) ou on corrige tout de suite. Modifier les tests pour les faire passer masquerait le défaut.

---

## Q20 — Le feedback à diverses échelles
Quelle association entre l'échelle de temps et la boucle de feedback XP est correcte ?

- A) Minutes : tests unitaires ; un jour : *stand-up* ; semaines : itération ; mois : livraison
- B) Minutes : itération ; un jour : livraison ; semaines : tests unitaires ; mois : *stand-up*
- C) Minutes : *stand-up* ; un jour : tests unitaires ; semaines : livraison ; mois : itération
- D) Minutes : livraison ; un jour : itération ; semaines : *stand-up* ; mois : tests unitaires

**Réponse :** A
**Explication :** De la boucle la plus courte à la plus longue : programmation en paires (secondes), **tests unitaires (minutes)**, *stand-up* (**un jour**), tests d'acceptation (jours), **plan d'itération (semaines)**, **plan de livraison (mois)**. Plus la boucle est courte, plus on corrige tôt.
