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

## Q1 — Sources d'inspiration
Quelles sont les principales sources d'inspiration du TMMi ?

- A) CMM et CMMi (SEI), et le TMM de Burnstein
- B) CMMi et la norme IEEE 829-2008
- C) ISO 9001 et le modèle en V augmenté
- D) Le manifeste agile et le TMM de Burnstein

**Réponse :** A
**Explication :** Le TMMi s'inspire du **CMM/CMMi** (dont il reprend la structure, ce qui facilite l'intégration des deux modèles) et du **TMM** d'Ilene Burnstein. Il a été créé parce que les tests accaparent 30 à 40 % des budgets, mais reçoivent peu d'importance dans le CMMi.

---

## Q2 — Une revue, est-ce du test ? (mise en situation)
Une équipe inspecte un document d'exigences, sans exécuter aucun code. Selon la définition du TMMi, est-ce du test ?

- A) Oui : le test inclut les activités statiques du cycle de vie
- B) Non : c'est de l'assurance qualité, une activité distincte du test
- C) Oui, mais seulement à partir du niveau 3, avec les revues
- D) Non : le test exige d'exécuter le logiciel sur des données

**Réponse :** A
**Explication :** Selon le TMMi, le test regroupe **toutes les activités du cycle de vie, statiques et dynamiques**, de planification, de préparation et d'évaluation des produits et artéfacts. Une revue est donc du test **statique**, quel que soit le niveau de maturité.

---

## Q3 — Les buts du test selon le TMMi
La définition TMMi du test vise trois buts. Lequel **n'en fait pas partie** ?

- A) Déterminer qu'ils satisfont leurs exigences
- B) Prouver l'absence de défauts
- C) Détecter des défauts
- D) Démontrer qu'ils sont propices à l'utilisation

**Réponse :** B
**Explication :** Les trois buts : **déterminer** que les produits satisfont leurs exigences, **démontrer** qu'ils sont propices à l'utilisation, **détecter** des défauts. Prouver l'absence de défauts est impossible (principe vu au cours 08).

---

## Q4 — Quel niveau ? (mise en situation)
Dans une organisation, les tests sont faits à la fin, s'il reste du temps, par le développeur, qui corrige au fur et à mesure. Les succès dépendent de deux employés-clés et ne se répètent pas d'un projet à l'autre. Quel niveau TMMi ?

- A) Niveau 3, défini
- B) Aucun niveau : il faut au moins un plan pour être classé
- C) Niveau 1, initial
- D) Niveau 2, géré

**Réponse :** C
**Explication :** Niveau **1** : processus chaotique, succès reposant sur des « héros », tests ad hoc après le codage, **test et débogage indissociables**, succès non répétables. Tout le monde est au moins au niveau 1 : il n'y a pas de niveau 0.

---

## Q5 — Quel niveau ? (mise en situation)
Une organisation a une stratégie et des plans de tests, gère les risques, rend le suivi des tests visible au management et utilise des techniques de conception de tests fonctionnels. Par contre, les testeurs n'interviennent qu'une fois le code terminé. Quel niveau TMMi ?

- A) Niveau 4, mesuré
- B) Niveau 3, défini
- C) Niveau 1, initial
- D) Niveau 2, géré

**Réponse :** D
**Explication :** Tout ça décrit le niveau **2**, mais l'indice clé est : « le test est **toujours considéré comme une activité post-développement** ». Au niveau 3, le test est **intégré dans tout le cycle de vie** et planifié dès le début du projet.

---

## Q6 — Quel niveau ? (mise en situation)
Les tests sont planifiés dès le début du projet, un groupe de test et un programme de formation existent, des revues par les pairs commencent et on considère les tests non fonctionnels. Il n'y a pas encore de programme de mesure. Quel niveau TMMi ?

- A) Niveau 5, optimisé
- B) Niveau 3, défini
- C) Niveau 4, mesuré
- D) Niveau 2, géré

**Réponse :** B
**Explication :** Niveau **3** : test **intégré au cycle de vie**, groupe de tests et formation (le test devient une profession), **début** des revues par les pairs et des tests non fonctionnels. Le programme de mesure institutionnalisé caractérise le niveau 4.

---

## Q7 — Revues par les pairs : quel niveau ? (mise en situation)
L'organisation utilise les revues par les pairs non seulement pour trouver des défauts, mais aussi pour **évaluer la qualité** du logiciel, avec des critères quantitatifs. Quel niveau TMMi ?

- A) Niveau 5, optimisé
- B) Niveau 2, géré
- C) Niveau 4, mesuré
- D) Niveau 3, défini

**Réponse :** C
**Explication :** Piège classique. Les revues par les pairs **commencent** au niveau **3**. Au niveau **4**, ce sont des **revues avancées** qui servent aussi à **évaluer la qualité**, et les artéfacts sont évalués avec des critères quantitatifs.

---

## Q8 — Quel niveau ? (mise en situation)
Un groupe dédié à l'amélioration des tests analyse les causes des défauts pour éviter qu'ils se reproduisent, à partir de processus de test statistiquement contrôlés. Quel niveau TMMi ?

- A) Niveau 4, mesuré (programme de mesure)
- B) Niveau 2, géré
- C) Niveau 3, défini
- D) Niveau 5, optimisé

**Réponse :** D
**Explication :** Niveau **5** : amélioration continue basée sur des processus **statistiquement contrôlés**, **prévention des défauts** et **groupe dédié** à l'amélioration des tests. Le niveau 4 mesure, mais ne vise pas encore la prévention.

---

## Q9 — Process Area : environnement de test
La Process Area « Environnement de test » appartient à quel niveau ?

- A) Niveau 4, mesuré
- B) Niveau 2, géré
- C) Niveau 3, défini
- D) Niveau 5, optimisé

**Réponse :** B
**Explication :** Niveau 2 : politique et stratégie de test, planification des tests, suivi et contrôle, conception et exécution, **environnement de test**. Ce sont les bases d'un processus géré.

---

## Q10 — Process Area : qualité
La Process Area « **Contrôle** de la qualité » appartient à quel niveau ?

- A) Niveau 3, défini
- B) Niveau 2, géré
- C) Niveau 5, optimisé
- D) Niveau 4, mesuré (évaluation de la qualité)

**Réponse :** C
**Explication :** Piège de vocabulaire. Le **contrôle** de la qualité est au niveau **5**, avec la prévention des défauts et l'optimisation du processus. L'**évaluation** de la qualité du logiciel est au niveau **4**, avec la mesure des tests et les revues avancées.

---

## Q11 — Process Areas du niveau 3
Quelles Process Areas appartiennent au niveau 3 ?
I. Programme de formation en tests
II. Revues par les pairs
III. Planification des tests
IV. Tests non fonctionnels

- A) I, III et IV
- B) II et IV seulement
- C) I, II et IV
- D) I, II, III et IV

**Réponse :** C
**Explication :** Niveau 3 : organisation des tests, **programme de formation**, intégration au cycle de vie, **tests non fonctionnels**, **revues par les pairs**. La **planification des tests** est une Process Area du niveau **2**.

---

## Q12 — Éléments requis
Dans une Process Area, lequel de ces éléments est **requis** ?

- A) Les artéfacts typiques
- B) Les buts spécifiques (SG)
- C) Les sous-pratiques
- D) Les pratiques spécifiques (SP)

**Réponse :** B
**Explication :** **Requis** : les buts génériques (GG) et spécifiques (SG). **Attendus** : les pratiques génériques (GP) et spécifiques (SP). **Informatifs** : sous-pratiques, artéfacts typiques, notes. Retiens : les **buts** sont requis, les **pratiques** sont attendues.

---

## Q13 — Générique ou spécifique ?
Un but s'applique de la même façon à « Planification des tests » et à « Environnement de test ». Qu'est-ce que c'est ?

- A) Une pratique spécifique (SP)
- B) Un élément informatif
- C) Un but spécifique (SG)
- D) Un but générique (GG)

**Réponse :** D
**Explication :** Un but **générique** est **commun à plusieurs** Process Areas. Un but **spécifique** est propre à **une seule** Process Area.

---

## Q14 — Le niveau 1
Combien de Process Areas le niveau 1 (initial) contient-il ?

- A) Aucune, par définition du modèle
- B) Cinq, comme le niveau 2
- C) Deux : exécution et débogage
- D) Une : « Politique et stratégie de test »

**Réponse :** A
**Explication :** « Chaque niveau (**sauf le premier**) est composé de Process Areas. » Le niveau 1 n'a aucune exigence : c'est le point de départ de toute organisation.

---

## Q15 — Objectif des tests au niveau 2
Quel est l'objectif principal des tests au niveau 2 (géré) ?

- A) S'assurer que le logiciel rencontre ses exigences
- B) Montrer que le logiciel fonctionne
- C) Prévenir l'apparition des défauts
- D) Évaluer la qualité du logiciel à l'aide de mesures quantitatives

**Réponse :** A
**Explication :** L'objectif évolue d'un niveau à l'autre. Niveau 1 : **montrer que ça fonctionne**. Niveau 2 : **s'assurer que le logiciel rencontre ses exigences**. Niveau 4 : évaluer la qualité par la mesure. Niveau 5 : **prévenir** les défauts.
