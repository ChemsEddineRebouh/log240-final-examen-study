# Résumé — Cours 08 : Introduction aux tests

> **À l'examen :** obj. 1 (erreur/défaut/défaillance), 2 (tester vs déboguer), 3 (modèle en V augmenté), 4 (principes de tests, vrai/faux), 5 (objectif du testeur), 6 (boîte noire vs boîte blanche).

## 1. Définitions de base

- **Logiciel** (ISO 24765) : ensemble de programmes, de procédures, de la documentation associée et des données qui concernent le fonctionnement d'un système informatique.
- **Groupe d'assurance qualité logicielle** : équipe compétente qui s'assure que toutes les actions nécessaires sont prises pendant le développement pour que le logiciel soit conforme aux exigences techniques.
- **Missions de l'AQ** : découvrir les fautes là où elles sont introduites (inspections), dériver systématiquement des cas de test efficaces, automatiser au maximum, et surveiller la qualité (fiabilité, maintenabilité, sécurité) avec des métriques.

## 2. Vérification vs validation (IEEE 829)

| | Vérification | Validation |
|---|---|---|
| Question | Construit-on le produit **correctement** ? | Construit-on le **bon** produit ? |
| Définition | Les produits d'une phase sont-ils conformes aux conditions imposées au début de cette phase ? | Les exigences spécifiées sont-elles satisfaites (pendant ou à la fin du cycle) ? |
| Activités | Inspections, revues par les pairs des livrables | Tests basés sur l'exécution (cas de test) |
| Exemple | Test système (comparé aux spécifications) | Test d'acceptation (comparé aux besoins de l'utilisateur final) |

## 3. Erreur → Défaut → Défaillance ⭐

| Terme | Définition | Nature | Exemple |
|---|---|---|---|
| **Erreur** (*error*) | **Action humaine** qui produit un résultat incorrect (ISO 24765) | Dans la tête du développeur | Mal comprendre la spec, se tromper d'indice |
| **Défaut / faute** (*defect, fault*) | Imperfection **dans le logiciel**, introduite par une erreur, qui **pourra** causer une défaillance si elle n'est pas corrigée | **Statique**, présente dans un artefact | `Max := x` dans le `else` |
| **Défaillance / panne** (*failure*) | Cessation de l'aptitude du produit à accomplir une fonction requise, ou incapacité à le faire dans les limites spécifiées (ISO 25000) | **Dynamique, observable** à l'exécution | Le programme affiche le mauvais maximum |

- Un défaut **ne cause pas toujours** une défaillance : le code fautif peut ne jamais être exécuté, ou seulement avec des entrées qui ne déclenchent pas le problème.
- Une erreur peut créer plusieurs défauts, et un défaut peut causer plusieurs défaillances.
- **Ariane 5** (1996, 370 M$) : la conversion `int16(x)` sans gestion d'exception est le **défaut** ; l'explosion à 40 s est la **défaillance**.
- **Therac-25** : surdoses de radiation (au moins 5 morts), aucun test sur les entrées non standard. **Mars Climate Orbiter** (1999, 300 M$) : mélange des unités impériales et métriques.

## 4. Tester vs déboguer ⭐

| Tester | Déboguer |
|---|---|
| Exécuter le logiciel pour **trouver des défaillances** (révéler des défauts) ou **gagner en confiance** | **Localiser** le défaut, **réparer** le code, **retester** |
| Fait par le testeur (spécialiste indépendant) | Fait par le développeur |
| Montre **qu'il y a** un problème | Trouve **où** il est et le corrige |

> « Ce n'est **pas** le travail du testeur de déboguer. »

## 5. Vocabulaire du test

- **Cas de test** : données d'**entrée** + **conditions d'exécution** (état de la base de données, configuration matérielle) + **sorties attendues**.
- **Suite (jeu) de tests** : ensemble de cas de test, avec ou sans procédures de test.
- **Oracle** : n'importe quel moyen permettant de **prédire le résultat attendu**, qu'on compare au résultat obtenu.
- **Stub (substitut)** : implémentation partielle d'un composant **dont dépend** le composant testé (un composant **appelé**).
- **Driver (pilote)** : implémentation partielle d'un composant **qui dépend** du composant testé (un composant **appelant**).
- **Harnais de tests** = stubs + drivers : ils permettent d'isoler le composant testé.
- Truc : le **D**river est au-**D**essus, le **S**tub est en de**S**sous.

## 6. Buts du test

- **Dijkstra (1972)** : le test peut montrer la **présence** de bugs, jamais leur **absence**.
- Aucune certitude absolue : il faut **combiner** le test avec d'autres activités de vérification (inspections).
- **But principal** : démontrer que le logiciel a une **sûreté de fonctionnement suffisante**.
- Les qualités d'un bon test : **efficace** pour découvrir des fautes, aide à les **localiser**, **répétable**, **automatisé** (pour réduire le coût) et **systématique** (pour être prévisible).

## 7. Qualités du logiciel et sûreté de fonctionnement

- **Correct** : obéit à sa spécification. On ne peut pas l'établir par le test, mais on peut **évaluer la fiabilité** statistiquement.
- **Fiable** : défaillances rares. Un logiciel peut être fiable sans être correct.
- **Robuste** : agit raisonnablement sous des conditions sévères, inhabituelles ou illégales.
- **Sécuritaire** : pas de défaillance catastrophique. Exemple du feu de circulation : il ne signale jamais deux verts en conflit et passe aux rouges clignotants en cas de problème.
- Les besoins varient selon le domaine : sécurité stricte pour le contrôle aérien, robustesse pour les télécoms, délai de mise en marché pour les produits de masse.

## 8. Traitement des fautes

| Évitement | Détection | Tolérance |
|---|---|---|
| Méthodologie de conception, **inspections**, vérification, gestion des configurations | **Tests** (composants, intégration, système), **débogage** | Transactions atomiques, redondance modulaire |

## 9. Principes fondamentaux

- **Pas de propriété de continuité** : contrairement à un pont (s'il tient un poids W1, il tient tout poids W2 ≤ W1), une petite différence d'entrée peut produire un comportement **totalement différent** dans un logiciel.
- **Test exhaustif impossible** (factorielle sur tous les entiers, compilateur sur tous les programmes possibles). On regroupe donc les entrées en **classes d'équivalence** et on choisit une entrée par classe.
- **Test intelligent** : choisir le sous-ensemble d'entrées qui **maximise la probabilité de révéler des défauts**, dans les contraintes de budget, de temps et de ressources.

## 10. Boîte noire vs boîte blanche ⭐

| | **Boîte noire** (fonctionnel, basé sur les spécifications) | **Boîte blanche** (structurel, boîte de verre) |
|---|---|---|
| Base | **Spécification**, pré- et post-conditions | **Code** (ou pseudo-code fidèle) |
| Le testeur sait | **Ce que** fait le logiciel, pas comment | **Comment** il le fait |
| Niveaux | **Tous** (fonction, module, système) | Surtout **unitaire** et **intégration** |
| Révèle | Défauts de **spécification**, fonctionnalités **manquantes** | Défauts de **logique, contrôle, séquence, initialisation, flux de données** |
| Ne révèle **pas** | Fonctionnalités **inattendues** (code non spécifié) | Fonctionnalités **manquantes** (non implémentées) |
| + | Conformité à la spec, s'adapte à toutes les granularités | On **mesure** la couverture avec certitude |
| − | Dépend de la qualité de la spec ; on ne sait pas jusqu'où on a testé | Coûteux (conception, exécution, analyse), ne passe pas à l'échelle |

**Exemple Max :**
```
if x > y then Max := x;
else          Max := x;   -- faute
```
- {(3,2), (2,3)} **détecte** la faute, car les deux branches sont couvertes.
- {(3,2), (4,3), (5,1)} : plus de tests, mais une seule branche est exécutée, donc la faute **n'est pas détectée**.
- **Leçon : c'est la couverture qui compte, pas le nombre de tests.**

## 11. Causes de défaillances et organisation des tests

- **Causes** : spécification incorrecte ou exigence manquante, exigence impossible à implémenter, défaut de conception, code inexact.
- **Étapes (Pfleeger)** : test unitaire → test d'intégration → test de fonction → test de performance → test d'acceptation → test d'installation.

| | Test unitaire | Test d'intégration | Test système |
|---|---|---|---|
| Base | Spécifications du module | Spécifications d'interface | Spécifications des exigences |
| Visibilité | Détails du code | Structure d'intégration | Aucune visibilité du code |
| Échafaudage | Complexe | Quelques drivers et stubs | Aucun driver ni stub |
| Cible | Comportement de modules simples | Interactions entre modules | Fonctionnalités du système |

- **Intégration** : des composants bien testés peuvent échouer ensemble à cause d'une mauvaise utilisation des interfaces, d'hypothèses incorrectes sur les modules voisins, ou de drivers et stubs trop simples.

## 12. Modèle en V (augmenté) ⭐

| Phase de développement (gauche) | Niveau de test planifié et conçu (droite) |
|---|---|
| Besoins / exigences | Test d'**acceptation** |
| Spécifications / analyse | Test **système** |
| Conception (architecture) | Test d'**intégration** |
| Conception détaillée (classes, méthodes, pré- et post-conditions) | Test **unitaire** (de classe) |

- **Le V augmenté (Burnstein)** : à **chaque phase**, on fait des **revues et inspections** du livrable, et on **planifie et conçoit** les tests du niveau correspondant. Les tests sont **planifiés tôt** et **exécutés tard**.
- **Pourquoi ?** On détecte les défauts là où ils sont introduits (pas de propagation), on identifie tôt les exigences **non testables**, on réduit les délais et on évite la pression d'une phase de tests en fin de projet.
- **Exigence testable** : « réponse < 1,5 s pour 95 % des requêtes » est testable ; « le système doit être convivial / raisonnablement rapide » ne l'est pas.
- **Activités de test** : établir les objectifs → concevoir → écrire → tester les cas de test → exécuter → évaluer les résultats → comprendre les causes des défaillances → tests de régression.

## 13. Rôle du testeur et les 11 principes ⭐

**Objectif principal du testeur** : **révéler des défauts** (trouver les points faibles et les circonstances où le logiciel échoue) pour **évaluer la qualité**. C'est un rôle perçu comme « destructeur ». Les testeurs devraient être **hiérarchiquement indépendants** des développeurs, être des spécialistes, et être soutenus par la direction.

1. Le test sollicite un composant avec des cas choisis pour **(i) révéler des défauts** et **(ii) évaluer la qualité**.
2. Un **bon** cas de test a une **forte probabilité de révéler un défaut non détecté**.
3. Les résultats doivent être **inspectés méticuleusement**.
4. Un cas de test doit **spécifier la sortie attendue**.
5. Il faut des cas pour les entrées **valides ET invalides**.
6. La probabilité qu'il reste des défauts est **proportionnelle** au nombre de défauts déjà trouvés dans ce composant.
7. Les tests sont faits par un **groupe indépendant** du développement.
8. Les tests doivent être **répétables et réutilisables**.
9. Les tests doivent être **planifiés**.
10. Les tests sont **intégrés au cycle de vie**.
11. Les tests demandent de la **créativité** et représentent un **défi**.

**Pièges fréquents (énoncés FAUX) :** « un bon test est un test qui passe » ; « le programmeur est le mieux placé pour tester son code » ; « un module avec beaucoup de bugs trouvés est maintenant fiable » ; « le test prouve l'absence de bugs » ; « la sortie attendue peut être fixée après l'exécution ».
