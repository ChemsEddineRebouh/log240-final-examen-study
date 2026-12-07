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

## Q1 — Quel document ? (mise en situation)
Pour les tests d'**intégration** seulement, le gestionnaire décrit la portée, l'approche, les ressources, le calendrier, les responsables de chaque tâche et les risques. Quel document rédige-t-il ?

- A) MTP (plan de test maître du projet)
- B) LTP (plan de test de niveau)
- C) LTPr (procédure de tests)
- D) LTD (conception de tests)

**Réponse :** B
**Explication :** Le **LTP** prescrit la portée, l'approche, les ressources et le calendrier **d'un niveau**, ainsi que les items à tester, les tâches, les responsables et les risques. Le **MTP** fait la planification **générale**, tous niveaux confondus. Piège : « un seul niveau » signifie LTP, pas MTP.

---

## Q2 — Quel document ? (mise en situation)
Un testeur écrit, étape par étape : démarrer le simulateur, charger le jeu de données B, exécuter les cas 12 à 18, puis récupérer les journaux. Quel document produit-il ?

- A) LTC (cas de tests)
- B) LTD (conception de tests)
- C) LTPr (procédure de tests)
- D) LTL (journal de tests)

**Réponse :** C
**Explication :** La **procédure** spécifie les **étapes d'exécution** d'un ensemble de cas de test. Le LTC définit **entrées et sorties attendues**. Le LTL est le relevé chronologique de ce qui s'est **réellement** passé. Le LTD détaille l'approche et les caractéristiques à tester.

---

## Q3 — Quel document ? (mise en situation)
Un document contient : « Entrée : âge = 64, montant = 100 $ ; sortie attendue : rabais de 0 $ ». De quel document s'agit-il ?

- A) LTD (conception de tests)
- B) LTC (cas de tests)
- C) LTPr (procédure de tests)
- D) LTL (journal de tests)

**Réponse :** B
**Explication :** Le **LTC** définit un cas de test : les **entrées** et les **sorties correspondantes**, associé à une conception de tests. Un journal (LTL) contiendrait plutôt la sortie **obtenue**, avec l'heure et la version.

---

## Q4 — Quel document ? (mise en situation)
Un document indique que la conception couvrira les caractéristiques « calcul du rabais » et « validation des entrées » avec des classes d'équivalence et des valeurs frontalières, et liste les tests associés. Quel est ce document ?

- A) LTD (conception de tests)
- B) LTP (plan de test de niveau)
- C) LTC (cas de tests)
- D) MTP (plan de test maître)

**Réponse :** A
**Explication :** Le **LTD** spécifie les **détails de l'approche** et identifie les **caractéristiques à tester** par cette conception, ainsi que les tests associés. Les valeurs précises d'entrée et de sortie viendront ensuite dans les LTC.

---

## Q5 — Résultat inattendu (mise en situation)
Pendant l'exécution, la sortie obtenue diffère de la sortie attendue. Le testeur ne sait pas encore si c'est un défaut du logiciel ou une erreur dans le cas de test. Que doit-il produire ?

- A) Rien, tant que le développeur n'a pas confirmé qu'il s'agit d'un défaut
- B) Un rapport d'anomalie (AR), puisque l'événement requiert une analyse
- C) Un rapport de niveau (LTR), qui résume les écarts trouvés pendant l'exécution
- D) Rien de plus que le LTL : un AR se rédige seulement pour un défaut confirmé

**Réponse :** B
**Explication :** L'**AR** documente **tout événement** survenu pendant les tests **qui requiert une analyse** : problème, incident, défaut, préoccupation, anomalie, erreur… Il n'est pas nécessaire de savoir déjà que c'est un défaut. L'exécution est aussi notée au journal (LTL), mais ça ne remplace pas l'AR.

---

## Q6 — Rapport intérimaire (mise en situation)
Au milieu des tests système, la direction demande où en sont les tests de ce niveau. Quel document répond à ce besoin ?

- A) LTR (rapport de tests de niveau, final)
- B) MTR (rapport de tests maître)
- C) LTL (journal de tests)
- D) LITSR (rapport intérimaire de niveau)

**Réponse :** D
**Explication :** Les trois rapports résument des résultats et fournissent une évaluation. Le **LITSR** est **intérimaire** (en cours de niveau), le **LTR** est produit à la **fin d'un niveau** et le **MTR** couvre **l'ensemble** du projet. Le LTL est un relevé brut, pas un sommaire.

---

## Q7 — Rapport de fin de niveau (mise en situation)
Les tests d'intégration sont terminés. On veut résumer les résultats de **ce niveau** et donner une évaluation. Quel document produit-on ?

- A) LITSR (rapport intérimaire de niveau)
- B) AR (rapport d'anomalie)
- C) LTR (rapport de tests de niveau)
- D) MTR (rapport de tests maître)

**Réponse :** C
**Explication :** Fin **d'un niveau** : **LTR**. Fin du projet, tous niveaux : MTR. En cours de niveau : LITSR. L'AR documente un événement précis, pas un sommaire.

---

## Q8 — Relations entre documents
Dans la figure du cours, un projet a 4 niveaux de test (unitaire, intégration, système, acceptation). Comment s'organisent les plans ?

- A) Un MTP chapeaute un LTP par niveau, chacun menant à ses LTD, puis à ses LTC
- B) Un seul LTP couvre les 4 niveaux, et le MTP n'est rédigé qu'à la fin du projet
- C) Chaque LTC a son propre LTP, et le MTP regroupe ensuite les LTD de chaque niveau
- D) Un LTP chapeaute quatre MTP, un par niveau, chacun menant à ses LTC

**Réponse :** A
**Explication :** **MTP → LTP (un par niveau) → LTD → LTC**, avec les procédures (LTPr), puis l'exécution, qui produit le LTL et les AR, et enfin les rapports (LITSR, LTR, MTR).

---

## Q9 — Relations : énoncé faux
Quel énoncé sur les relations entre les documents est **faux** ?

- A) Le LTL et les AR sont produits avant l'exécution, à partir des LTC
- B) Les rapports LITSR, LTR et MTR s'appuient sur les résultats de l'exécution des tests
- C) Les LTC sont associés à une conception de tests (LTD)
- D) Chaque LTD est rattaché au LTP d'un niveau donné

**Réponse :** A
**Explication :** Le **journal (LTL)** et les **rapports d'anomalie (AR)** sont produits **pendant ou après l'exécution** des tests, pas avant. Ils alimentent ensuite les rapports de sommaire.

---

## Q10 — Documents au niveau d'intégrité 2
Un projet a un niveau d'intégrité **2 (marginal)**. Lequel de ces documents **n'est pas** requis ?

- A) AR (rapport d'anomalie)
- B) LTPr (procédure de tests)
- C) MTR (rapport de tests maître)
- D) LITSR (rapport intérimaire de niveau)

**Réponse :** C
**Explication :** Niveaux 4 et 3 : **tous** les documents. Niveau 2 : tous **sauf MTP et MTR**. Niveau 1 : tous sauf MTP, **LITSR** et MTR. Piège : le LITSR manque seulement au niveau 1.

---

## Q11 — Du niveau 1 au niveau 2
Quel document est requis au niveau d'intégrité 2, mais **pas** au niveau 1 ?

- A) MTP (plan de test maître)
- B) LTR (rapport de tests de niveau)
- C) LTPr (procédure de tests)
- D) LITSR (rapport intérimaire)

**Réponse :** D
**Explication :** Niveau 1 : LTP, LTD, LTC, LTPr, LTL, AR, LTR. Le niveau 2 ajoute le **LITSR**. Le MTP (et le MTR) n'apparaît qu'aux niveaux **3 et 4**. Le LTR et la LTPr sont présents aux deux niveaux.

---

## Q12 — Choisir le niveau d'intégrité (mise en situation)
Le logiciel de freinage d'un train : une panne peut causer des blessures graves, mais un frein mécanique de secours permet d'éviter l'accident (atténuation partielle à complète). Quel niveau d'intégrité ?

- A) 3, critique
- B) 1, négligeable
- C) 4, catastrophique
- D) 2, marginal

**Réponse :** A
**Explication :** La clé est l'**atténuation**. Niveau 4 : conséquences graves et **aucune atténuation possible**. Niveau 3 : conséquences sérieuses, **atténuation partielle à complète possible**. Niveau 2 : conséquences mineures, atténuation complète. Niveau 1 : négligeable, aucune atténuation requise.

---

## Q13 — Choisir le niveau d'intégrité (mise en situation)
Un module génère un rapport mensuel interne. S'il échoue, le rapport sort en retard (conséquences mineures), et on peut le regénérer à la main sans problème. Quel niveau d'intégrité ?

- A) 4, catastrophique
- B) 2, marginal
- C) 3, critique
- D) 1, négligeable

**Réponse :** B
**Explication :** Niveau 2 : une fonction prévue n'est pas réalisée, avec des **conséquences mineures**, et une **atténuation complète** est possible. Au niveau 1, les conséquences seraient **négligeables** et aucune atténuation ne serait même **requise**.

---

## Q14 — À quoi sert le niveau d'intégrité ?
Dans IEEE 829, à quoi sert principalement le niveau d'intégrité ?

- A) À classer les rapports d'anomalie selon la gravité du défaut rapporté
- B) À fixer le pourcentage minimal de couverture à atteindre avant la livraison
- C) À mesurer la maturité du processus de test de l'organisation qui développe
- D) À déterminer quelles tâches de test et quels documents doivent être réalisés

**Réponse :** D
**Explication :** La norme utilise les niveaux d'intégrité pour **déterminer les tâches de test à réaliser** (et donc la documentation à produire). Il s'agit de l'importance relative du logiciel pour ses parties prenantes (complexité, risque, sûreté, sécurité, etc.). La maturité du processus relève du TMMi, pas de IEEE 829.

---

## Q15 — Utilisation partielle
Lors d'une utilisation **partielle** de la norme IEEE 829, quelles grandes étapes suit-on ?

- A) Planifier, concevoir, définir les cas et procédures puis exécuter, et rapporter les résultats
- B) Rédiger tous les documents de la norme, puis retirer ceux qui ne sont pas utiles au projet
- C) Identifier le concept d'intégrité, choisir le niveau, inventorier les documents, établir leur contenu
- D) Exécuter les tests, rapporter les anomalies, puis rédiger le plan à partir des résultats

**Réponse :** A
**Explication :** Utilisation **partielle** : planification → conception → cas et procédures suivis de l'exécution → rapport des résultats. L'autre séquence (concept d'intégrité, niveau, activités, inventaire, contenu) est celle de l'utilisation **complète**.

---

## Q16 — Utilisation complète
Lors d'une utilisation **complète** de la norme, quelle étape vient **juste après** « identifier le niveau d'intégrité désiré » ?

- A) Établir le contenu de chaque document de test à produire
- B) Identifier les activités de test en fonction du niveau d'intégrité
- C) Effectuer l'inventaire de toute la documentation de test nécessaire au projet
- D) Identifier le concept d'intégrité applicable au logiciel

**Réponse :** B
**Explication :** Ordre complet : 1. identifier le concept d'intégrité applicable ; 2. identifier le niveau d'intégrité désiré (1 à 4) ; 3. **identifier les activités de test selon ce niveau** ; 4. faire l'inventaire de la documentation ; 5. établir le contenu de chaque document.

---

## Q17 — Où chercher dans la norme ?
Tu veux savoir quelles **tâches de test** réaliser pour un logiciel de niveau d'intégrité 3. Où chercher dans la norme ?

- A) Section 13
- B) Section 4
- C) Section 8
- D) Annexe C

**Réponse :** D
**Explication :** Les **tâches de test** sont décrites à l'**annexe C**. La section 4 **définit** les niveaux d'intégrité. Les sections 8 à 17 décrivent le contenu de chaque document : 8 pour le MTP, 9 pour le LTP… 13 pour le LTL.

---

## Q18 — Le document désuet
Un document identifie les items transmis pour les tests, le responsable de chaque item, sa localisation physique et son statut. Que dit la version 2008 de la norme à son sujet ?

- A) C'est le MTP, qui gère les items de tous les projets de l'organisation
- B) C'est le LTP, qui identifie les items à tester et le personnel responsable
- C) C'est le rapport de transmission d'items de test, désuet et inclus ailleurs
- D) C'est le journal de tests, qui consigne les items exécutés et leur statut

**Réponse :** C
**Explication :** Le **rapport de transmission d'items de test** est marqué **désuet (inclus ailleurs)** dans IEEE 829-2008. Piège : le LTP identifie bien les items à tester, mais pas leur localisation physique ni leur statut de transmission.
