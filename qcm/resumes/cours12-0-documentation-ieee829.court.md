## Documents (associer le sigle et le but)

| Sigle | But en une ligne |
|---|---|
| **MTP** | Plan **global** des tests (un ou plusieurs projets) |
| **LTP** | Plan **d'un niveau** : portée, approche, ressources, calendrier, responsables, risques |
| **LTD** | **Conception** : quelles caractéristiques tester et l'approche détaillée |
| **LTC** | **Cas** : entrées et sorties attendues |
| **LTPr** | **Procédure** : les étapes d'exécution |
| **LTL** | **Journal chronologique** de l'exécution |
| **AR** | **Anomalie** : un événement à analyser |
| **LITSR / LTR / MTR** | Rapports : intérimaire / d'un niveau / global |

Le rapport de transmission d'items de test est **désuet**.

## Enchaînement

**MTP → LTP (un par niveau) → LTD → LTC → LTPr → exécution → LTL + AR → LITSR, LTR, MTR**

## Niveaux d'intégrité (section 4)

| Niveau | Gravité | Documents |
|---|---|---|
| 4 | Catastrophique, aucune atténuation possible | **Tous** |
| 3 | Critique | **Tous** |
| 2 | Marginal | Sans MTP ni MTR |
| 1 | Négligeable | Sans MTP, LITSR ni MTR |

**MTP et MTR seulement aux niveaux 3 et 4.** Les tâches de test sont à l'**annexe C**.
