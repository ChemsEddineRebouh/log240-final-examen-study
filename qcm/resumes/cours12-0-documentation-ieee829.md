# Résumé — Cours 12-0 : Documentation de tests (IEEE Std 829-2008)

> **À l'examen :** obj. 16 (but de chaque document, souvent sous forme d'association), 17 (relations entre les documents à partir d'une figure), 25 (quand utiliser les documents et où chercher dans la norme).

## 1. Deux façons d'utiliser la norme

| Utilisation **complète** | Utilisation **partielle** |
|---|---|
| 1. Identifier le **concept d'intégrité** applicable | 1. Planification des tests |
| 2. Identifier le **niveau d'intégrité** désiré (1 à 4) | 2. Conception des tests |
| 3. Identifier les **activités de test** selon ce niveau | 3. Cas et procédures de tests, puis exécution |
| 4. Faire l'**inventaire de la documentation** nécessaire | 4. Rapport des résultats |
| 5. Établir le **contenu** de chaque document | |

## 2. Niveaux d'intégrité (section 4 de la norme)

- **Définition** : une indication de l'**importance relative** du logiciel (ou d'une caractéristique, d'un composant ou d'un niveau de test) pour ses **parties prenantes**, établie par des attributs : complexité, évaluation du risque, sûreté, sécurité, intégrité des données, performance, fiabilité, qualité, coût, taille...
- **Utilité** : déterminer **quelles tâches de test** réaliser et **quels documents** produire.

| Niveau | Gravité | Conséquence d'une panne | Atténuation |
|---|---|---|---|
| **4** | **Catastrophique** | Conséquences graves : perte de vie, perte du système, dommages environnementaux, pertes économiques ou sociales | **Aucune** possible |
| **3** | **Critique** | La mission n'est pas réalisée, avec des conséquences sérieuses : blessure permanente, dégradation majeure | **Partielle à complète** |
| **2** | **Marginal** | Une fonction n'est pas réalisée, avec des conséquences **mineures** | **Complète** possible |
| **1** | **Négligeable** | Une fonction n'est pas réalisée, avec des conséquences négligeables | **Non requise** |

> Ne pas confondre avec les niveaux **TMMi** (Initial, Géré, Défini, Mesuré, Optimisé).

## 3. Les documents et leur but (obj. 16) ⭐

| Sigle | Document | But |
|---|---|---|
| **MTP** | Plan de test **maître** (*Master Test Plan*) | Documenter la **planification et la gestion générales** des tests dans un ou plusieurs projets (section 8) |
| **LTP** | Plan de test **de niveau** (*Level Test Plan*) | Prescrire la **portée, l'approche, les ressources et le calendrier** d'un niveau ; identifier les items et caractéristiques à tester, les tâches, les **responsables** et les **risques** |
| **LTD** | **Conception** de tests de niveau (*Level Test Design*) | Spécifier les **détails de l'approche** et identifier les **caractéristiques à tester** par cette conception, ainsi que les tests associés |
| **LTC** | **Cas** de tests de niveau (*Level Test Case*) | Définir un cas de test : **entrées et sorties correspondantes**, associé à une conception |
| **LTPr** | **Procédure** de tests de niveau | Spécifier les **étapes d'exécution** d'un ensemble de cas de test (ou les étapes pour analyser un item logiciel) |
| **LTL** | **Journal** de tests (*Level Test Log*) | Fournir un **relevé chronologique** de tous les détails pertinents de l'exécution |
| **AR** | **Rapport d'anomalie** (*Anomaly Report*) | Documenter **tout événement** du processus de test qui **requiert une analyse** (problème, incident, défaut, anomalie, erreur...) |
| **LITSR** | Rapport **intérimaire** d'état des tests de niveau | Donner l'état d'avancement des tests en cours |
| **LTR** | **Rapport** de tests de niveau | **Résumer** les résultats d'un niveau et fournir une **évaluation** |
| **MTR** | Rapport de tests **maître** | Résumer et évaluer les résultats de **tous les niveaux** |
| — | Rapport de transmission d'items de test | Identifier les items transmis pour les tests (responsable, localisation, statut). **Désuet** : maintenant inclus ailleurs |

**Pour ne pas confondre :**
- **LTD vs LTC vs LTPr** : la conception dit **quelles caractéristiques** tester et comment ; le cas dit **quelles entrées et sorties** ; la procédure dit **comment exécuter**, étape par étape.
- **LTL vs AR** : le journal note **tout** chronologiquement ; l'AR porte sur **un** événement à analyser.
- **LTR vs MTR** : un niveau vs tous les niveaux.

## 4. Relations entre les documents (obj. 17) ⭐

```
                      MTP (plan d'ensemble)
          ┌─────────────┼──────────────┬───────────────┐
     LTP unitaire   LTP intégration   LTP système   LTP acceptation
          │             │              │               │
     LTD unitaire   LTD intégration   LTD système   LTD acceptation
          │             │              │               │
     LTC unitaire   LTC intégration   LTC système   LTC acceptation
          └──────────── LTPr (procédures) ─────────────┘
                              │
                     EXÉCUTION DES TESTS
                     ┌────────┴────────┐
                 LTL (journal)     AR (anomalies)
                     └────────┬────────┘
                  LITSR, LTR, MTR (rapports)
```

- **Planification** (MTP → LTP) → **conception** (LTD) → **spécification** (LTC, LTPr) → **exécution** (LTL, AR) → **rapport** (LITSR, LTR, MTR).
- Le MTP **chapeaute** un LTP par niveau. Chaque LTP se **raffine** en conceptions, cas et procédures. L'exécution produit des journaux et des rapports d'anomalies, qui **alimentent** les rapports de sommaire.

## 5. Documents requis selon le niveau d'intégrité

| Niveau | Documents requis |
|---|---|
| 4 Catastrophique | MTP, LTP, LTD, LTC, LTPr, LTL, AR, LITSR, LTR, MTR (**tous**) |
| 3 Critique | MTP, LTP, LTD, LTC, LTPr, LTL, AR, LITSR, LTR, MTR (**tous**) |
| 2 Marginal | LTP, LTD, LTC, LTPr, LTL, AR, LITSR, LTR (**sans MTP ni MTR**) |
| 1 Négligeable | LTP, LTD, LTC, LTPr, LTL, AR, LTR (**sans MTP, LITSR ni MTR**) |

**Règle à retenir** : plus le niveau d'intégrité est élevé, plus la documentation est complète. Le **MTP et le MTR ne sont requis qu'aux niveaux 3 et 4.**

## 6. Où chercher dans la norme (obj. 25)

- **Section 4** : niveaux d'intégrité (le tableau des documents par niveau est à la p. 16).
- **Section 8** : MTP. **Sections 9 et plus** : documents de niveau (LTP, LTD, LTC, LTPr, LTL, AR, rapports).
- **Annexe C** : **tâches de test**.
