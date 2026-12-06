## Défauts révélés par niveau (obj. 8)

| Niveau | Défauts typiques |
|---|---|
| Unitaire | Algorithme, logique, données, initialisation **dans l'unité** |
| Intégration | **Interfaces** : type et ordre des paramètres, hypothèses sur les autres modules |
| Système | Fonctions manquantes, performance, stress (deadlock, race), sécurité, reprise |
| Acceptation | Écarts avec les **besoins réels**, en environnement de production |

## Unité (obj. 9)

- **Procédural** : fonction ou procédure (une fonction cohésive, compilable seule).
- **OO** : **méthode ou classe**, au choix. Unité = méthode : beaucoup de stubs. Unité = classe : trouve les défauts d'encapsulation, d'héritage et de polymorphisme, mais teste moins finement chaque méthode.

## Tests unitaires OO (obj. 10)

1. Tester avec des **séquences d'appels** (ex. : pile : push, push, full, pop…).
2. Vérifier l'**état** de l'objet, et pas seulement la valeur retournée (push sur une pile pleine, pop sur une pile vide).
3. Un **parent** change : on re-teste **tous les enfants**. Une méthode est **redéfinie** : on la re-teste avec de **nouveaux cas**.

## Intégration (obj. 11)

| Stratégie | Besoin | + | − |
|---|---|---|---|
| Big Bang | — | Simple | Cause d'une panne introuvable. **Non recommandé** |
| Descendante | **Stubs** | Fonction principale vue tôt | Performance vue tard, beaucoup de stubs |
| Ascendante | **Drivers** | Défauts faciles à isoler | Haut niveau (UI) testé en dernier |
| Sandwich | Les deux | Utilitaires testés tôt | Couche du milieu mal testée |

- **Procédural** : un **module** à la fois ; accent sur les paramètres et les valeurs de retour.
- **OO** : un **cluster de classes** à la fois ; accent sur les **messages entre objets**. Le polymorphisme multiplie les combinaisons (3 × 3 = 9 ensembles de tests).

## À retenir aussi

- **Régression** : ce n'est **pas un niveau**. On réexécute les tests après un changement, à tous les niveaux.
- **Client unique** → tests d'**acceptation**. **Logiciel de masse** → **alpha** (en interne) puis **bêta** (vrais clients).
- **Stress** : trouver le point de rupture. **Reprise** : redémarrage et commutation vers un réplica.
