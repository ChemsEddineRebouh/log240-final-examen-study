# Résumé — Cours 12-1 : TMMi (Test Maturity Model integration)

> **À l'examen :** obj. 24 (concepts de haut niveau du TMMi).

## 1. Qu'est-ce que le TMMi et pourquoi ?

- C'est un **modèle de maturité** propre au **processus de test** (tmmi.org, TMMi Foundation, R1.0, 2012).
- **Pourquoi un autre modèle ?** Les tests représentent **30 à 40 % des budgets**, mais ils ont **peu d'importance** dans les modèles comme le CMMi. La communauté des tests a donc créé son propre modèle.
- **Inspirations** : **CMM / CMMi** (SEI) et **TMM** (I. Burnstein, Illinois Institute of Technology).

## 2. Définition du test selon le TMMi

Le test est le processus qui comprend **toutes les activités du cycle de vie**, **statiques et dynamiques**, de **planification**, de **préparation** et d'**évaluation** des produits logiciels et des artefacts associés, pour :
- déterminer qu'ils **satisfont leurs exigences** ;
- démontrer qu'ils sont **propices à l'utilisation** ;
- **détecter des défauts**.

> Les activités **statiques** (revues, inspections) font donc partie du test.

## 3. Les 5 niveaux et leurs Process Areas ⭐

| Niveau | Nom | Process Areas (PA) |
|---|---|---|
| **5** | **Optimisé** | Prévention des défauts · Contrôle de la qualité · Optimisation (amélioration continue) du processus de test |
| **4** | **Mesuré** | Mesure des tests · Évaluation de la qualité du logiciel · Revues par les pairs **avancées** |
| **3** | **Défini** | Organisation des tests (centre d'expertise) · Programme de formation en tests · Intégration des tests dans le cycle de vie · Tests **non fonctionnels** · Revues par les pairs |
| **2** | **Géré** | Politique et stratégie de test · Planification des tests · Suivi et contrôle des tests · Conception et exécution des tests · Environnement de test |
| **1** | **Initial** | **Aucun** PA |

Mnémotechnique : **I**nitial → **G**éré → **D**éfini → **M**esuré → **O**ptimisé (« **I**l **G**agne **D**es **M**édailles d'**O**r »).

## 4. Caractéristiques de chaque niveau

**Niveau 1 : Initial**
- Processus de test **chaotique**, non défini ; le succès repose sur quelques **« héros »**.
- Tests **ad hoc**, faits **après** le développement ; **tests et débogage indissociables**.
- L'objectif des tests est de **montrer que ça fonctionne**.
- On promet beaucoup et on tourne les coins ronds en temps de crise. On manque de ressources, de personnel qualifié et d'outils.
- Les succès **ne sont pas répétables**. Problèmes typiques de qualité, d'échéances et de budget.

**Niveau 2 : Géré**
- Début d'un processus **géré** ; **séparation du test et du débogage**.
- Le processus est **suivi même en temps de crise**.
- Le test est **encore une activité post-développement**.
- On élabore une **stratégie et des plans de tests** et on utilise la **gestion du risque**.
- Le processus est **suivi, contrôlé et visible** pour la direction.
- On utilise des **techniques de conception de tests fonctionnels** ; on introduit des **niveaux de tests** avec leurs objectifs.
- Objectif principal : s'assurer que le logiciel **rencontre ses exigences**.

**Niveau 3 : Défini**
- Les tests sont **pleinement intégrés dans le cycle de vie**, et la **planification commence en début de projet**.
- Il y a un **groupe de tests** et un **programme de formation**, et le test est vu comme une **profession**.
- L'**amélioration du processus** de test est institutionnalisée.
- On lance un **programme de revues par les pairs** et on commence à considérer les **tests non fonctionnels**.
- Les processus sont **génériques** et plus matures qu'au niveau 2.

**Niveau 4 : Mesuré**
- Un **programme de mesure** du processus de test est institutionnalisé.
- Les mesures servent à prendre des **décisions basées sur des faits**.
- Les artefacts sont évalués avec des **critères quantitatifs**.
- Les **revues par les pairs** servent aussi à **évaluer la qualité** du logiciel, et pas seulement à trouver des défauts.

**Niveau 5 : Optimisé**
- **Amélioration continue** basée sur une compréhension quantitative de processus **statistiquement contrôlés**.
- L'accent est mis sur la **prévention des défauts**.
- Un **groupe dédié à l'amélioration des tests** est créé, avec du personnel hautement spécialisé.

**Évolution de l'objectif des tests :** montrer que ça marche (1) → rencontrer les exigences (2) → test intégré au cycle de vie (3) → évaluer la qualité de façon mesurée (4) → prévenir les défauts (5).

## 5. Structure du TMMi (inspirée du CMMi)

```
Niveaux de maturité
   └── Process Areas (PA 1 … PA n)      (sauf au niveau 1)
         ├── Buts spécifiques (SG)  → Pratiques spécifiques (SP)
         └── Buts génériques (GG)   → Pratiques génériques (GP)
```

| Type d'élément | Contenu |
|---|---|
| **Requis** | **Buts génériques (GG)**, communs à plusieurs PA ; **buts spécifiques (SG)**, propres à un PA |
| **Attendus** | **Pratiques génériques (GP)** et **pratiques spécifiques (SP)** |
| **Informatifs** | Sous-pratiques, artefacts typiques, notes... |

- Comme sa structure est calquée sur celle du **CMMi**, les deux modèles sont **complémentaires** et faciles à **intégrer**.

## 6. Pièges fréquents

- Les **revues par les pairs** sont au niveau 3 ; les revues **avancées** sont au niveau 4.
- Les **tests non fonctionnels** sont au niveau 3, pas au niveau 2.
- Au niveau 2, le test est encore **post-développement** ; il n'est intégré au cycle de vie qu'au niveau 3.
- La **prévention des défauts** est au niveau 5 ; la **mesure** est au niveau 4.
- Le niveau 1 n'a **aucun** Process Area.
