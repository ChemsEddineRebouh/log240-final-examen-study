# QCM — LOG240 Cours 12-0 : Documentation de tests (IEEE Std 829-2008)

> **Instructions pour l'animateur (Gemini) :**
> Tu es mon animateur de quiz pour préparer l'examen final de LOG240 (Tests et maintenance).
> 1. Pose-moi **une seule question à la fois**, avec ses choix de réponse. **Ne révèle jamais la réponse ni l'explication avant que j'aie répondu.**
> 2. Quand je réponds, dis-moi si c'est correct, donne la bonne réponse et explique **pourquoi** (en t'appuyant sur l'explication fournie, et en expliquant aussi pourquoi les autres choix sont faux).
> 3. Garde le compte de mon score (ex. : « Score : 7/10 »).
> 4. Si je me trompe, note la question et, à la fin, **repose-moi les questions ratées** (dans un ordre différent).
> 5. Mélange l'ordre des questions. À la fin, donne-moi un bilan : score final, notions à retravailler.
> 6. Si je dis « indice », donne un indice sans révéler la réponse.

**Objectifs d'examen couverts :** 16 (but de chaque document), 17 (relations entre documents), 25 (quand utiliser les documents et où chercher dans la norme).

---

## Q1 — Plan de test maître (MTP)
Quel est le but du **MTP** (*Master Test Plan*) ?

- A) Documenter la planification et la gestion générales des tests d'un ou plusieurs projets
- B) Documenter les anomalies et résumer les résultats à la fin du projet
- C) Définir les entrées et les sorties attendues des cas de test d'un niveau
- D) Fournir un relevé chronologique détaillé de l'exécution des tests de tous les niveaux du projet

**Réponse :** A
**Explication :** Le MTP (section 8 de la norme) est le plan d'ensemble des tests. C'est lui qui chapeaute les plans de chaque niveau (LTP).

---

## Q2 — Plan de test de niveau (LTP)
Le **LTP** (*Level Test Plan*) sert à :

- A) Planifier et gérer globalement les tests de l'ensemble des niveaux d'un ou plusieurs projets
- B) Spécifier les étapes d'exécution d'un ensemble de cas de test d'un niveau
- C) Résumer les résultats des tests d'un niveau et fournir une évaluation
- D) Prescrire la portée, l'approche, les ressources et le calendrier des tests d'un niveau

**Réponse :** D
**Explication :** Il y a un LTP par niveau : unitaire, intégration, système, acceptation.

---

## Q3 — Conception de tests (LTD)
Le **LTD** (*Level Test Design*) sert à :

- A) Détailler l'approche de test et identifier les caractéristiques à tester
- B) Documenter un événement qui requiert une analyse durant les tests
- C) Planifier les ressources, le calendrier, les responsables et les risques d'un niveau
- D) Définir un cas de test, avec ses entrées et ses sorties attendues

**Réponse :** A
**Explication :** Ordre de raffinement : plan (LTP) → conception (LTD) → cas (LTC) → procédure (LTPr).

---

## Q4 — Cas de tests (LTC)
Le **LTC** (*Level Test Case*) sert à :

- A) Consigner chronologiquement les détails de l'exécution
- B) Décrire l'approche détaillée de test et les caractéristiques à tester par la conception
- C) Définir un cas de test (entrées et sorties) associé à une conception
- D) Spécifier les étapes d'exécution d'un ensemble de cas

**Réponse :** C
**Explication :** C'est la définition d'un cas de test du cours 08 : entrées, conditions et **sorties attendues**.

---

## Q5 — Procédure de tests (LTPr)
La **procédure de tests** (LTPr) sert à :

- A) Spécifier les étapes d'exécution d'un ensemble de cas de test
- B) Définir les entrées et les sorties attendues d'un cas de test donné
- C) Résumer les résultats et évaluer les items testés
- D) Établir le niveau d'intégrité de chaque composant

**Réponse :** A
**Explication :** Le cas de test dit **quoi** tester (entrées et sorties). La procédure dit **comment** exécuter, étape par étape.

---

## Q6 — Journal de tests (LTL)
Le **journal de tests** (LTL, *Level Test Log*) sert à :

- A) Fournir un relevé chronologique des détails de l'exécution des tests
- B) Spécifier les étapes à suivre pour exécuter un ensemble de cas
- C) Documenter un événement inattendu qui requiert une analyse
- D) Résumer les résultats des tests d'un niveau et les évaluer à la fin de celui-ci

**Réponse :** A
**Explication :** Le journal est produit **pendant l'exécution**, en même temps que les rapports d'anomalies (AR).

---

## Q7 — Rapport d'anomalie (AR)
Le **rapport d'anomalie** (AR, *Anomaly Report*) sert à :

- A) Fournir un relevé chronologique de toutes les exécutions de tests
- B) Résumer l'ensemble des activités de test d'un niveau et les évaluer
- C) Documenter tout événement survenu en test qui requiert une analyse
- D) Identifier les items transmis à l'équipe de test pour une version

**Réponse :** C
**Explication :** Un AR est créé à partir d'une observation consignée lors de l'exécution (journal). Il déclenche ensuite l'analyse et le débogage.

---

## Q8 — Rapports de sommaire
Les rapports **LITSR, LTR et MTR** servent à :

- A) Consigner chronologiquement chaque exécution et chaque anomalie
- B) Résumer les résultats d'activités de test et fournir une évaluation
- C) Planifier l'intégration et le calendrier des différents niveaux
- D) Définir les cas de tests et les sorties attendues de chaque niveau

**Réponse :** B
**Explication :** LITSR = rapport intérimaire d'état des tests de niveau (*Level Interim Test Status Report*) ; LTR = rapport de tests de niveau (*Level Test Report*) ; MTR = rapport de tests maître (*Master Test Report*).

---

## Q9 — Document désuet
Quel document est indiqué comme **désuet** (inclus ailleurs) dans la version 2008 de la norme ?

- A) La procédure de tests de niveau (LTPr)
- B) Le plan de test maître (MTP)
- C) Le rapport de transmission d'items de test
- D) Le rapport intérimaire d'état des tests (LITSR)

**Réponse :** C
**Explication :** Ce rapport identifiait les items de test transmis pour les tests (responsable, localisation physique, statut). Il est maintenant inclus ailleurs.

---

## Q10 — Relations entre documents
Quel enchaînement reflète correctement les relations entre les documents ?

- A) MTP → LTP → LTC → LTD → exécution → LTPr → AR et LTL → LITSR, MTR, LTR
- B) MTP → LTP → LTD → LTC → LTPr → exécution → LTL et AR → LITSR, LTR, MTR
- C) MTP → LTD → LTP → LTPr → LTC → exécution → AR et LTL → LTR, LITSR, MTR
- D) LTP → MTP → LTC → LTD → LTPr → exécution → LTL et AR → MTR, LTR, LITSR

**Réponse :** B
**Explication :** Le MTP chapeaute les LTP de chaque niveau (unitaire, intégration, système, acceptation). Chaque LTP se raffine en conceptions (LTD), puis en cas (LTC) et en procédures (LTPr). L'exécution produit des journaux (LTL) et des rapports d'anomalies (AR), qui alimentent les rapports de sommaire.

---

## Q11 — Niveau d'intégrité : définition
Un niveau d'intégrité est :

- A) Le nombre de défauts trouvés dans un composant, qui détermine quels tests doivent être refaits en priorité
- B) Le niveau de maturité TMMi que l'organisation doit atteindre pour ce projet
- C) Le pourcentage de couverture que les tests doivent atteindre avant la livraison
- D) L'importance relative du logiciel pour ses parties prenantes (complexité, risque, sûreté…)

**Réponse :** D
**Explication :** La norme (section 4) utilise les niveaux d'intégrité pour déterminer **quelles tâches de test** doivent être réalisées et **quels documents** produire.

---

## Q12 — Les 4 niveaux d'intégrité
Quels sont les 4 niveaux d'intégrité, du plus élevé au plus faible ?

- A) 4 Élevé, 3 Moyen, 2 Faible, 1 Nul
- B) 4 Catastrophique, 3 Critique, 2 Marginal, 1 Négligeable
- C) 4 Optimisé, 3 Défini, 2 Géré, 1 Initial
- D) 1 Catastrophique, 2 Critique, 3 Marginal, 4 Négligeable

**Réponse :** B
**Explication :** Les noms indiquent la gravité des conséquences d'une panne. Attention : D correspond aux niveaux du **TMMi**, ne pas confondre.

---

## Q13 — Niveau catastrophique
Au niveau d'intégrité **4 (catastrophique)**, que se passe-t-il si le logiciel ne s'exécute pas correctement ?

- A) Des conséquences importantes surviennent, mais une atténuation complète est possible
- B) Des conséquences graves (perte de mission, de données…) surviennent, mais une atténuation partielle reste possible
- C) Des conséquences graves (perte de vie, du système…) surviennent, sans atténuation possible
- D) Une fonction mineure n'est pas réalisée, avec des conséquences négligeables

**Réponse :** C
**Explication :** Niveau 3 (critique) : conséquences sérieuses, atténuation partielle à complète possible. Niveau 2 (marginal) : conséquences mineures, atténuation complète possible. Niveau 1 (négligeable) : conséquences négligeables, aucune atténuation requise.

---

## Q14 — Documents selon le niveau
Selon la norme, à quels niveaux d'intégrité le **MTP** (plan maître) est-il requis ?

- A) Seulement au niveau 4 (catastrophique)
- B) Seulement aux niveaux 4 et 3 (catastrophique, critique)
- C) À tous les niveaux d'intégrité, de 1 à 4
- D) Seulement aux niveaux 2 et 1 (marginal et négligeable)

**Réponse :** B
**Explication :** Niveaux 4 et 3 : tous les documents (MTP, LTP, LTD, LTC, LTPr, LTL, AR, LITSR, LTR, MTR). Niveau 2 : sans MTP ni MTR. Niveau 1 : sans MTP, LITSR ni MTR. Moins le logiciel est critique, moins il faut de documentation.

---

## Q15 — Utilisation complète vs partielle
Lors d'une utilisation **complète** de la norme IEEE 829, quelle est la première étape ?

- A) Rédiger le plan de test maître (MTP), puis les plans de chaque niveau
- B) Choisir les documents à produire selon le budget disponible
- C) Concevoir les cas de tests à partir des exigences du logiciel
- D) Identifier le concept d'intégrité, puis le niveau d'intégrité désiré

**Réponse :** D
**Explication :** Utilisation complète : identifier le concept d'intégrité → le niveau d'intégrité → les activités de test selon ce niveau → l'inventaire de la documentation nécessaire → le contenu de chaque document. Utilisation partielle : planification → conception → cas et procédures → exécution → rapport des résultats.

---

## Q16 — Où chercher dans la norme
Où trouve-t-on la liste des tâches de tests dans IEEE 829-2008 ?

- A) Section 4
- B) Section 17
- C) Préface
- D) Annexe C

**Réponse :** D
**Explication :** Les tâches de tests sont décrites à l'**annexe C**. Les niveaux d'intégrité sont à la **section 4**, le MTP à la **section 8**, et les documents de niveau aux sections suivantes (9 et plus).

---

## Q17 — Association
Un testeur exécute les tests du jour. Il note l'heure, la version testée, les cas exécutés et les observations. Quel document remplit-il ?

- A) LTL (journal de tests)
- B) LTPr (procédure de tests)
- C) LTP (plan de tests)
- D) AR (rapport d'anomalie)

**Réponse :** A
**Explication :** C'est un relevé **chronologique** de l'exécution. S'il observe un comportement anormal, il crée aussi un **AR**.

---

## Q18 — Association
Le gestionnaire doit présenter à la direction une évaluation globale de tous les niveaux de test du projet, à la fin du projet. Quel document produit-il ?

- A) LITSR (rapport intérimaire)
- B) MTR (rapport de tests maître)
- C) LTR (rapport de tests de niveau)
- D) MTP (plan de tests maître)

**Réponse :** B
**Explication :** Le MTR résume les résultats de tous les niveaux. Le LTR résume un seul niveau, et le LITSR est un rapport d'état intérimaire.
