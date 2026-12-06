# Résumé — Cours 12 : XP, TDD et réusinage

> **À l'examen :** obj. 22 (réusinage, concepts de haut niveau) et 23 (XP et TDD, à très haut niveau). Les diapos ne couvrent presque pas le réusinage : la section 5 s'appuie sur les notions générales (Fowler).

## 1. eXtreme Programming (XP) : motivations

- **Risques du développement logiciel** : livraison retardée, projet annulé, **système qui se dégrade**, trop de défauts, mauvaise compréhension des affaires, changement du contexte d'affaires, *gold plating* (fonctionnalités inutiles), roulement de personnel.
- **Options d'affaires**, à **maximiser** : (1) **abandonner**, (2) **changer de direction**, (3) **remettre une décision à plus tard**, (4) **élargir la portée**.
- **Théorie des options (Black-Scholes)** : attendre avant d'ajouter une fonctionnalité a une **valeur**. Exemple : coût de 10 $, gain espéré de 15 $ avec une forte incertitude. La valeur de l'option d'attendre un an est d'environ 7,87 $, soit plus que la valeur nette de 5 $. D'où **YAGNI** (« You Aren't Going to Need It »).
- **Coût des changements** : la courbe traditionnelle est **exponentielle** dans le temps. XP prétend que, dans certaines circonstances (tests automatisés, réusinage, simplicité), la courbe peut s'**aplatir**, ce qui augmente encore la valeur d'attendre.

## 2. Quand utiliser XP ?

- Quand les **exigences sont floues** ou **changent souvent**.
- **Conditions gagnantes** : petite équipe de **2 à 12 personnes** (rarement jusqu'à 30) ; projets de **3 à 9 mois** ; environ **12 itérations d'une à trois semaines**.

## 3. Variables, valeurs, principes, activités

| Élément | Contenu |
|---|---|
| **4 variables clés** | **Coût, Temps, Qualité, Portée** |
| **5 valeurs** | **Communication, Simplicité, Feedback, Respect, Courage** |
| **9 principes** | Feedback rapide · supposer la simplicité · changement incrémental · accommoder le changement · travail de qualité · petit investissement initial · expérimentation · communications ouvertes et honnêtes · voyager léger |
| **5 activités** | Planification, Management, Conception, Programmation, Tests |

## 4. Pratiques XP (extremeprogramming.org)

- **Planification** : *user stories* ; planification des livraisons ; **petites livraisons fréquentes** ; projet découpé en **itérations** ; planification au début de chaque itération.
- **Management** : espace de travail ouvert et dédié ; **rythme soutenable** ; *stand-up meeting* quotidien ; mesure de la **vélocité** ; rotation des personnes ; « réparer XP quand ça casse ».
- **Conception** : **simplicité** ; **métaphore** du système ; **cartes CRC** ; *spike solutions* pour réduire le risque ; **aucune fonctionnalité ajoutée trop tôt** (YAGNI) ; **réusiner quand et partout où c'est possible**.
- **Codage** : **client toujours disponible** ; standards de code ; **le test unitaire est codé en premier** ; **programmation en paires** pour tout le code de production ; une seule paire intègre à la fois ; **intégrer souvent** ; ordinateur d'intégration dédié ; **propriété collective** du code.
- **Tests** : tout le code a des tests unitaires ; tout le code passe **tous** les tests unitaires avant d'être livré ; **quand un bug est trouvé, des tests sont créés** ; les tests d'acceptation sont exécutés souvent et le **score est publié**.
- **Feedback à diverses échelles** : secondes (pair), minutes (tests unitaires), heures (intégration), jours (*stand-up*), semaines (itération), mois (livraison).

### Stratégie de tests XP

| Type | Description | Taux de réussite attendu |
|---|---|---|
| **Tests programmeurs** | Méthode par méthode, **toujours avant de coder la méthode** | **100 %** |
| **Tests d'acceptation** | Tests fonctionnels de haut niveau, basés sur les *stories* | **Pourcentage élevé**, seuil **négocié avec le client** |

## 5. Réusinage (refactoring) (obj. 22)

- **Définition** : modifier la **structure interne** du code pour l'améliorer (lisibilité, duplication, conception) **sans changer son comportement externe observable**.
- **Ce n'est PAS** ajouter une fonctionnalité ou corriger un bug, puisque les deux changent le comportement.
- **Pourquoi** : combattre la **dégradation** du système et la dette technique, rendre le code plus facile à comprendre, modifier et tester, et aplatir la courbe du coût des changements.
- **Prérequis** : un ensemble de **tests automatisés qui passent**, qui sert de **filet de sécurité** (lien avec la **régression**).
- **Étapes** :
  1. S'assurer que tous les tests passent.
  2. Repérer un « mauvais signe » dans le code (*code smell*) : duplication, méthode trop longue, classe trop grosse, nom peu clair, nombre magique...
  3. Appliquer **une seule petite transformation**.
  4. **Réexécuter les tests**. S'ils échouent, annuler ou corriger.
  5. Répéter.
- **Exemples de réusinages (catalogue de Martin Fowler, refactoring.com)** : *Extract Method*, *Rename Method/Variable*, *Move Method/Field*, *Extract Class*, *Inline Method*, *Replace Magic Number with Symbolic Constant*, *Replace Conditional with Polymorphism*.
- **Dans XP** : on réusine **quand et partout où c'est possible**. **Dans le TDD** : c'est la **3e étape** du cycle.

## 6. Test Driven Development (TDD)

- **But** : « du **code propre qui fonctionne** » (*clean code that works*).
- **Deux règles** : (1) écrire du nouveau code **seulement si un test automatisé échoue** ; (2) **éliminer la duplication**.
- **Cycle** :
  1. **Rouge** : écrire un **petit test qui échoue**.
  2. **Vert** : le faire passer **le plus vite possible**, « en commettant tout péché requis ».
  3. **Réusiner** : **éliminer toute duplication** (code et données), en gardant les tests au vert.
- On répète le cycle à petits pas. Les tests s'accumulent et forment une suite de **régression** automatisée.
- **Exemple classique** : *Money* (arithmétique avec plusieurs devises), de Kent Beck (*Test-Driven Development By Example*, 2003).

## 7. Références

- K. Beck, *eXtreme Programming eXplained — embrace change* (2000) : le pourquoi et le quoi de XP.
- Manifeste Agile : agilemanifesto.org.
- Réusinage : refactoring.com (Martin Fowler).
- Introduction au TDD : Scott W. Ambler (agiledata.org).
