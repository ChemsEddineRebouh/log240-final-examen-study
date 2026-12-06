# Résumé — Cours 10 : Niveaux de tests

> **À l'examen :** obj. 8 (défauts révélés à chaque niveau), 9 (unité en procédural vs OO), 10 (préoccupations des tests unitaires OO), 11 (intégration procédurale vs OO).

## 1. Pourquoi des niveaux de tests ?

- Pour **gérer la complexité** et parce que chaque niveau a des **objectifs différents**.
- Les niveaux sont les mêmes en procédural et en OO, mais certains concepts doivent être **adaptés**.

| Niveau d'abstraction | Procédural | Orienté objet |
|---|---|---|
| Plus petit | Fonction / procédure | Méthode (ou classe) |
| Intermédiaire | Sous-système (groupe de fonctions) | Classe → **cluster** (groupe de classes) |
| Global | Système | Système |

- **Harnais de tests** = drivers + stubs. Ils coûtent des ressources. Des outils aident : JUnit, TestNG, jMock, EasyMock, Mockito, FitNesse, Hamcrest.

## 2. Défauts révélés à chaque niveau (obj. 8) ⭐

| Niveau | Base de conception | Défauts typiquement révélés |
|---|---|---|
| **Unitaire** | Spécification et conception détaillée du module, code | Défauts **algorithmiques**, de **logique de contrôle**, de **données**, de **séquence**, d'**initialisation** ; mauvaise description fonctionnelle **dans l'unité** |
| **Intégration** | Spécifications d'**interface**, architecture | Défauts d'**interface** : paramètres de mauvais type ou dans le mauvais ordre, mauvaise sémantique, hypothèses incorrectes sur les modules voisins (valeur de retour), stubs et drivers trop simplistes ; en OO : messages entre objets, polymorphisme |
| **Système** | Spécification des exigences | Fonctions manquantes ou incorrectes, **performance**, **stress** (manque de ressources, **interblocage**, **concurrence critique**), configuration, **sécurité**, **reprise**, fiabilité, convivialité |
| **Acceptation / alpha / bêta** | Besoins de l'usager, manuel d'utilisation | Écarts avec les **besoins réels**, dans l'**environnement de production** et en **conditions d'utilisation réelles** (vrais usagers, journée normale) ; problèmes d'**installation** |

## 3. Tests système

- **Fonctionnels (boîte noire)** : toutes les classes valides sont **acceptées** ; toutes les classes invalides sont **rejetées**, mais le système reste **disponible** ; toutes les classes de sortie, tous les **états** et toutes les **transitions** sont exercés ; toutes les fonctions sont exercées.
- **Performance** : vérifier les exigences de performance **spécifiées et quantifiées**.
- **Marges (stress)** : le système tourne avec ses ressources au **maximum**. But : trouver l'**ultime point de rupture**. Ces tests révèlent des défauts que les autres ne trouvent pas : manque prématuré de ressources, **deadlock**, **race condition**. À faire aussi tôt que possible (en unitaire et en intégration), pour avoir le temps de réagir.
- **Configuration** : performance et disponibilité après une reconfiguration ; les composants interchangeables le sont vraiment. Tests : permuter les composants, induire une défaillance, puis plusieurs.
- **Sécurité** : disponibilité, intégrité, confidentialité. On se protège des personnes malveillantes (vol de données, usurpation d'identité, déni de service) et des erreurs de bonne foi. Demande une expertise poussée.
- **Reprise (recovery)** : **redémarrage** depuis le dernier point de reprise (*checkpoint*) et **commutation** vers un réplica. On vérifie les transactions perdues, fusionnées, incorrectes ou dupliquées.
- Il y a aussi des tests de **fiabilité** et de **convivialité**. Tous ces types ne sont pas requis pour tous les systèmes. Les tests unitaires et d'intégration sont souvent réutilisés, mais modifiés ou complétés.

## 4. Tests d'intégration ⭐

- **Buts** : détecter les défauts **aux interfaces** et assembler progressivement les unités en sous-systèmes, puis en système.
- On intègre normalement des unités déjà **revues** et qui ont **passé leurs tests unitaires**.
- Les unités peuvent encore contenir des défauts, car les stubs et drivers n'étaient que des **approximations**.
- L'**ordre d'intégration** influence le coût (stubs et drivers), l'ordre du codage et la minutie des tests. Il faut le planifier pour qu'une défaillance pointe vers des causes probables.

### Stratégies en procédural (hiérarchie A → B, C, D → E, F, G)

| Stratégie | Principe | + | − |
|---|---|---|---|
| **Big Bang** | Tout est intégré d'un coup | Acceptable pour un petit système bien structuré, ou si on fait confiance aux composants | Cause d'une défaillance **difficile à trouver** ; il faut attendre que tout soit prêt. **Non recommandé** |
| **Descendante (top-down)** | Du haut de l'arbre vers le bas, en largeur ou en profondeur d'abord | **Stubs, pas de drivers** ; zone suspecte limitée ; début tôt ; **fonctionnalité principale validée tôt** ; développement en parallèle | Problèmes de **performance découverts tard** ; stubs nombreux, complexes et risqués ; inadéquate si les spécifications du bas sont instables |
| **Ascendante (bottom-up)** | Des feuilles vers le haut | **Drivers, pas de stubs** ; anomalies (d'interface) faciles à isoler ; début tôt ; parallélisme ; utilitaires et composants critiques en performance validés tôt | Les composants de **haut niveau** (souvent les plus importants, ex. : l'interface usager) sont testés **en dernier** ; les défauts de conception sont découverts tard |
| **Sandwich** | Couche cible ; descendante au-dessus, ascendante en dessous | Utilitaires testés tôt ; pas de stubs pour les utilitaires ; pas de drivers pour le haut | La **couche cible** peut ne pas être testée à fond (d'où le « sandwich modifié ») |

**Synthèse :**

| | Ascendante | Descendante | Big Bang | Sandwich |
|---|---|---|---|---|
| Début de l'intégration | Tôt | Tôt | Tard | Tôt |
| Système démontrable | Tard | Tôt | Tard | Tôt |
| Drivers | Oui | Non | Oui | Oui |
| Stubs | Non | Oui | Oui | Oui |
| Facilité à planifier et contrôler | Facile | Difficile | Facile | Difficile |

- **Critères de couverture** : tous les **nœuds** (chaque module appelé au moins une fois), tous les **appels** (chaque module appelé l'est par **chacun** de ses appelants), tous les **chemins** (séquences d'appels).
- Le choix de la stratégie dépend du **risque** (modules risqués testés tôt) et de la **disponibilité** des modules.
- **Conception** : boîte noire **et** boîte blanche ; on réutilise des tests unitaires (en les adaptant). On insiste sur les **interfaces** : paires entrées/sorties, relations d'appel, **type** et **ordre** des paramètres. On utilise le flux de contrôle et le flux de données.

### Intégration orientée objet (obj. 11) ⭐

| Procédural | Orienté objet |
|---|---|
| Intégration **un module à la fois** | Intégration **un cluster (groupe de classes) à la fois**, rarement une classe à la fois |
| Accent sur les paramètres, valeurs de retour, fichiers, SGBD | Accent sur les **messages entre objets** : comportement **inter**classe, pas **intra**classe |
| Hiérarchie d'appels (arbre) | Relations d'héritage, de contenance et d'association, **polymorphisme** et **liaison dynamique** |

- Il y a **deux problèmes** : tester les interactions et trouver un **ordre d'intégration optimal**.
- **Niveaux d'intégration OO** : les membres dans une classe → des classes par **héritage** → des classes par **contenance** → des classes associées formant un sous-système → les sous-systèmes formant l'application.
- **Polymorphisme** : A envoie un message à D, où A a 2 sous-classes et D aussi (aucune n'est abstraite), donc **3 × 3 = 9** ensembles de tests. Si le message a un paramètre polymorphe à 3 types, on obtient **27**.
- **Choix des clusters** : (1) des classes qui coopèrent pour des fonctionnalités **simples**, combinées ensuite ; ou (2) des classes qui coopèrent **peu**, puis la couche qui les utilise (une architecture en couches aide).

## 5. Tests unitaires

- **Unité** : le **plus petit composant testable**. But : chaque unité fonctionne selon sa spécification.
- **En procédural** (obj. 9) : une **fonction ou procédure** qui réalise **une seule fonction cohésive**, peut être **compilée séparément**, correspond à une tâche du WBS et tient sur **une page**.
- **En OO** (obj. 9) : une **méthode ou une classe**, au choix (décision n° 1).

| | Unité = méthode | Unité = classe |
|---|---|---|
| + | Bonne couverture, chaque méthode probablement correcte | Les autres méthodes sont utilisées **directement** ; révèle les défauts d'**encapsulation, d'héritage, de polymorphisme, d'instanciation**, de stockage et de récupération d'objets |
| − | Beaucoup de **stubs** de méthodes (pire quand la classe a beaucoup de méthodes) | Test des méthodes individuelles **moins complet** |

### Préoccupations des tests unitaires OO (obj. 10) ⭐

1. **Tester adéquatement une classe** : définir des objectifs de couverture **par méthode**, ou bien choisir avec soin des **séquences d'invocation**, car toutes les séquences, c'est infaisable. Exemple de la pile : `create, empty, push×3, full, show_top, pop×3, empty`. Compromis : tester individuellement les méthodes critiques, puis la classe avec des séquences.
2. **Observer l'état** : la valeur de retour ne suffit pas. On fait des **tests basés sur les états** en ajoutant des appels qui vérifient l'état (`show_top`, `empty`, `full`) ; il faut ajouter ces méthodes d'accès si elles n'existent pas. On teste les cas limites : **push sur une pile pleine** et **pop sur une pile vide**.
3. et 4. **Re-tester** : chaque changement d'**implémentation** demande de re-tester la classe et ses dépendantes, même si l'interface n'a pas changé. Si le **parent** change, on re-teste **tous les enfants**. Si un enfant est ajouté ou modifié, on re-teste les méthodes **héritées dans leur nouveau contexte**. Si une méthode est **redéfinie** (*overriding*), on la re-teste, et de **nouveaux cas** seront probablement nécessaires.

### État de l'art vs état de la pratique

| État de l'art | État de la pratique (trop souvent) |
|---|---|
| Tests **planifiés** (ressources, boîte noire et blanche) et **publics** (résultats et défauts sauvegardés, visibles par tous) | Le développeur teste lui-même, informellement, dès que ça compile |
| Faits par une **personne indépendante** | Rien n'est sauvegardé |
| L'unité est **inspectée** avant ses tests | Revue informelle, sans mémoire |

- **Tâches du testeur** : planifier, concevoir les cas et les procédures, définir les relations entre tests, préparer le code auxiliaire (harnais).
- Pour les unités critiques, on fait aussi des tests de stress, de performance et de sécurité.
- **Exécution** possible quand l'unité est prête, que les cas sont conçus (idéalement revus) et que le harnais est disponible.
- Une unité est **prête à être intégrée** quand elle passe tous ses tests (exception : quelqu'un accepte d'en assumer le risque).

## 6. Régression, alpha, bêta, acceptation

- **(Non-)régression** : ce **n'est pas un niveau** de test. On **réexécute** des tests après une modification pour s'assurer qu'on n'a rien brisé. C'est pertinent à **tous les niveaux**.
- **Client unique → tests d'acceptation** : basés sur les exigences et le manuel d'utilisation ; souvent la **condition du paiement final** ; il faut s'y préparer ; ils incluent des tests d'**installation** si on doit se connecter aux infrastructures du client.
- **Logiciel de masse → alpha puis bêta** : **alpha** dans l'organisation (avec ses propres employés comme usagers) ; **bêta** chez un **petit groupe de vrais clients**. Tous les problèmes signalés ne sont pas forcément corrigés tout de suite (report à une version future).

## 7. Sommaire

Chaque niveau se concentre sur un niveau d'abstraction, a ses propres objectifs, révèle des types de défauts différents, s'appuie sur des artefacts différents, évalue des caractéristiques fonctionnelles et de qualité, et a son **propre plan de test**.
